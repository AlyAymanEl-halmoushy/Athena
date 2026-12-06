/*
 * ATHENA server
 * - serves the website (all the .html / .css / .js / images files)
 * - provides the account API used by signin.html and join.html
 *
 * Accounts are stored in server/data/users.json (created automatically).
 * Passwords are hashed with bcrypt and never stored or returned as text.
 */
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const SECRET_FILE = path.join(DATA_DIR, "secret.txt");

fs.mkdirSync(DATA_DIR, { recursive: true });

/* ---------- secret for signing login tokens ---------- */
function loadSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  if (fs.existsSync(SECRET_FILE)) return fs.readFileSync(SECRET_FILE, "utf8").trim();
  const secret = crypto.randomBytes(48).toString("hex");
  fs.writeFileSync(SECRET_FILE, secret, { mode: 0o600 });
  return secret;
}
const SECRET = loadSecret();

/* ---------- tiny file database ---------- */
let users = [];
try {
  users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
} catch (e) {
  users = [];
}

function saveUsers() {
  const tmp = USERS_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(users, null, 2));
  fs.renameSync(tmp, USERS_FILE);
}

const findByEmail = (email) => users.find((u) => u.email === email);
const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, createdAt: u.createdAt });

/* ---------- helpers ---------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DAY = 24 * 60 * 60 * 1000;
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 10);

const text = (v) => (typeof v === "string" ? v.trim() : "");
const normEmail = (v) => text(v).toLowerCase();

function validPassword(p) {
  return typeof p === "string" && p.length >= 6 && Buffer.byteLength(p) <= 72;
}

function fail(res, status, error, field) {
  return res.status(status).json({ error, field });
}

function makeToken(user, remember) {
  const ms = remember ? 30 * DAY : DAY;
  const token = jwt.sign({ sub: user.id }, SECRET, { expiresIn: Math.floor(ms / 1000) });
  return { token, expiresAt: Date.now() + ms };
}

/* simple in-memory rate limiter */
const hits = new Map();
function tooMany(key, max, windowMs) {
  const now = Date.now();
  let h = hits.get(key);
  if (!h || h.reset < now) {
    h = { n: 0, reset: now + windowMs };
    hits.set(key, h);
  }
  h.n += 1;
  return h.n > max;
}
setInterval(() => {
  const now = Date.now();
  for (const [k, h] of hits) if (h.reset < now) hits.delete(k);
}, 60 * 1000).unref();

const clientIp = (req) => req.socket.remoteAddress || "unknown";

/* true only for a direct request from this same computer (not through a proxy) */
function isLocalRequest(req) {
  const ip = req.socket.remoteAddress || "";
  const loopback = ip === "127.0.0.1" || ip === "::1" || ip === "::ffff:127.0.0.1";
  return loopback && !req.headers["x-forwarded-for"];
}

const resetCodes = new Map(); // email -> { code, expires, tries }

/* ---------- app ---------- */
const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});

/* ---------- API ---------- */
app.get("/api/health", (req, res) => res.json({ ok: true }));

app.post("/api/register", (req, res) => {
  if (tooMany("register:" + clientIp(req), 20, 60 * 60 * 1000)) {
    return fail(res, 429, "Too many attempts. Please try again later.");
  }

  const name = text(req.body.name);
  const email = normEmail(req.body.email);
  const password = req.body.password;

  if (name.length < 2 || name.length > 80) return fail(res, 400, "Please enter your full name.", "name");
  if (!EMAIL_RE.test(email) || email.length > 254) return fail(res, 400, "Please enter a valid email address.", "email");
  if (!validPassword(password)) return fail(res, 400, "Password must contain at least 6 characters.", "password");
  if (findByEmail(email)) return fail(res, 409, "An account with this email already exists.", "email");

  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    passwordHash: bcrypt.hashSync(password, 10),
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  saveUsers();

  res.status(201).json({ user: publicUser(user), ...makeToken(user, true) });
});

app.post("/api/login", (req, res) => {
  const email = normEmail(req.body.email);
  const password = typeof req.body.password === "string" ? req.body.password : "";
  const key = "login:" + clientIp(req) + ":" + email;

  if (tooMany(key, 8, 15 * 60 * 1000)) {
    return fail(res, 429, "Too many attempts. Please wait a few minutes and try again.");
  }

  const user = findByEmail(email);
  // always run bcrypt so response time does not reveal whether the email exists
  const ok = bcrypt.compareSync(password, user ? user.passwordHash : DUMMY_HASH);

  if (!user || !ok) return fail(res, 401, "Incorrect email or password.");

  hits.delete(key);
  res.json({ user: publicUser(user), ...makeToken(user, !!req.body.remember) });
});

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  try {
    const payload = jwt.verify(token, SECRET);
    const user = users.find((u) => u.id === payload.sub);
    if (!user) throw new Error("no user");
    req.user = user;
    next();
  } catch (e) {
    fail(res, 401, "Please sign in again.");
  }
}

app.get("/api/me", requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

/*
 * Password reset.
 * No email service is connected, so the code is printed in the server window.
 * When you open the site on the same computer it is also shown on the page (demo).
 */
app.post("/api/forgot", (req, res) => {
  const email = normEmail(req.body.email);
  const local = isLocalRequest(req);

  if (tooMany("forgot:" + clientIp(req), 10, 15 * 60 * 1000)) {
    return fail(res, 429, "Too many attempts. Please try again later.");
  }
  if (!EMAIL_RE.test(email)) return fail(res, 400, "Please enter a valid email address.", "email");

  const user = findByEmail(email);

  if (!user) {
    if (local) return fail(res, 404, "No account found with this email.", "email");
    return res.json({ ok: true, message: "If an account exists for that email, a reset code has been sent." });
  }

  const code = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
  resetCodes.set(email, { code, expires: Date.now() + 15 * 60 * 1000, tries: 0 });
  console.log("[reset code] " + email + " -> " + code);

  if (local) {
    return res.json({ ok: true, demoCode: code, message: "Demo mode: no email is sent, so your code is shown here." });
  }
  res.json({ ok: true, message: "If an account exists for that email, a reset code has been sent." });
});

app.post("/api/reset", (req, res) => {
  const email = normEmail(req.body.email);
  const code = text(req.body.code);
  const password = req.body.password;

  if (tooMany("reset:" + clientIp(req), 20, 15 * 60 * 1000)) {
    return fail(res, 429, "Too many attempts. Please try again later.");
  }
  if (!validPassword(password)) return fail(res, 400, "Password must contain at least 6 characters.", "password");

  const entry = resetCodes.get(email);
  const user = findByEmail(email);
  const bad = () => fail(res, 400, "Invalid or expired code.", "code");

  if (!entry || !user || entry.expires < Date.now()) return bad();

  entry.tries += 1;
  if (entry.tries > 5) {
    resetCodes.delete(email);
    return bad();
  }

  const a = Buffer.from(code.padEnd(6));
  const b = Buffer.from(entry.code);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return bad();

  user.passwordHash = bcrypt.hashSync(password, 10);
  saveUsers();
  resetCodes.delete(email);
  res.json({ ok: true });
});

app.use("/api", (req, res) => fail(res, 404, "Not found."));

/* ---------- website files ---------- */
// never serve the server code, the saved accounts, or project config files
app.use((req, res, next) => {
  let p;
  try {
    p = decodeURIComponent(req.path).toLowerCase();
  } catch (e) {
    return res.status(400).end();
  }
  const hidden =
    /^\/(server|node_modules)(\/|$)/.test(p) ||
    /^\/(package(-lock)?\.json|readme\.md)$/.test(p) ||
    p.split("/").some((seg) => seg.startsWith("."));
  if (hidden) return res.status(404).send("Not found");
  next();
});
app.use(express.static(ROOT));

/* ---------- errors ---------- */
app.use((err, req, res, next) => {
  if (req.path.startsWith("/api")) {
    const status = err.status && err.status < 500 ? err.status : 500;
    return fail(res, status, status === 500 ? "Server error. Please try again." : "Invalid request.");
  }
  res.status(500).send("Server error");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("ATHENA is running:  http://localhost:" + PORT);
});
