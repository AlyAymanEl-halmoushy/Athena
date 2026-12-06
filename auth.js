/*
 * ATHENA accounts (shared by index.html, signin.html and join.html)
 *
 * - If the Node server is running (npm start), accounts live on the server.
 * - If not (for example you opened the file directly, or the site is on a
 *   static host), it falls back to demo accounts stored in this browser only.
 */
(function () {
  "use strict";

  var SESSION_KEY = "athenaSession";
  var USERS_KEY = "athenaUsers";
  var RESET_KEY = "athenaResetCodes";
  var DAY = 24 * 60 * 60 * 1000;

  /* ---------- safe storage ---------- */
  function getStore(name) {
    try { return window[name]; } catch (e) { return null; }
  }
  var LS = getStore("localStorage");
  var SS = getStore("sessionStorage");

  function read(store, key) {
    try { return store ? store.getItem(key) : null; } catch (e) { return null; }
  }
  function write(store, key, value) {
    try { if (!store) return false; store.setItem(key, value); return true; } catch (e) { return false; }
  }
  function remove(store, key) {
    try { if (store) store.removeItem(key); } catch (e) { /* ignore */ }
  }
  function readJSON(store, key, fallback) {
    try { return JSON.parse(read(store, key)) || fallback; } catch (e) { return fallback; }
  }

  function fail(message, field) {
    var err = new Error(message);
    err.field = field;
    throw err;
  }
  function normEmail(v) { return String(v || "").trim().toLowerCase(); }

  /* ---------- server or local? ---------- */
  var modePromise = null;
  function detectMode() {
    if (!modePromise) {
      modePromise = (async function () {
        if (location.protocol === "file:") return "local";
        try {
          var ctrl = new AbortController();
          var timer = setTimeout(function () { ctrl.abort(); }, 2500);
          var res = await fetch("api/health", { cache: "no-store", signal: ctrl.signal });
          clearTimeout(timer);
          var data = await res.json();
          return data && data.ok === true ? "server" : "local";
        } catch (e) {
          return "local";
        }
      })();
    }
    return modePromise;
  }

  async function api(path, body, token) {
    var headers = { "Content-Type": "application/json" };
    if (token) headers.Authorization = "Bearer " + token;
    var res;
    try {
      res = await fetch("api/" + path, {
        method: body ? "POST" : "GET",
        headers: headers,
        body: body ? JSON.stringify(body) : undefined
      });
    } catch (e) {
      fail("Can't reach the server. Please try again.");
    }
    var data = {};
    try { data = await res.json(); } catch (e) { /* no body */ }
    if (!res.ok) {
      var err = new Error(data.error || "Something went wrong. Please try again.");
      err.field = data.field;
      err.status = res.status;
      throw err;
    }
    return data;
  }

  /* ---------- session ---------- */
  function clearSession() {
    remove(LS, SESSION_KEY);
    remove(SS, SESSION_KEY);
  }
  function saveSession(session, remember) {
    clearSession();
    var json = JSON.stringify(session);
    if (!write(remember ? LS : SS, SESSION_KEY, json)) write(LS, SESSION_KEY, json);
  }
  function getSession() {
    var raw = read(SS, SESSION_KEY) || read(LS, SESSION_KEY);
    if (!raw) return null;
    try {
      var s = JSON.parse(raw);
      if (!s || !s.user) return null;
      if (s.expires && Date.now() > s.expires) { clearSession(); return null; }
      return s;
    } catch (e) {
      return null;
    }
  }

  /* ---------- local (browser only) accounts ---------- */
  function randomHex(bytes) {
    var arr = new Uint8Array(bytes);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (var i = 0; i < bytes; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return Array.prototype.map.call(arr, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }

  function weakHash(str) {
    var h1 = 5381, h2 = 52711;
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      h1 = (h1 * 33) ^ c;
      h2 = (h2 * 33) ^ c;
    }
    return (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16);
  }

  async function hashPassword(password, salt) {
    var c = window.crypto;
    if (c && c.subtle && window.TextEncoder) {
      var enc = new TextEncoder();
      var key = await c.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
      var bits = await c.subtle.deriveBits(
        { name: "PBKDF2", salt: enc.encode(salt), iterations: 100000, hash: "SHA-256" },
        key, 256
      );
      return "p1:" + Array.prototype.map.call(new Uint8Array(bits), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    }
    return "w1:" + weakHash(salt + password);
  }

  function publicUser(u) {
    return { id: u.id, name: u.name, email: u.email, createdAt: u.createdAt };
  }

  /* ---------- public actions ---------- */
  async function register(data) {
    var name = String(data.name || "").trim();
    var email = normEmail(data.email);
    var password = String(data.password || "");

    if ((await detectMode()) === "server") {
      var r = await api("register", { name: name, email: email, password: password });
      saveSession({ mode: "server", token: r.token, user: r.user, expires: r.expiresAt }, true);
      write(LS, "athenaEmail", email);
      return r.user;
    }

    var users = readJSON(LS, USERS_KEY, {});
    if (users[email]) fail("An account with this email already exists.", "email");

    var salt = randomHex(16);
    var user = { id: randomHex(8), name: name, email: email, createdAt: new Date().toISOString() };
    users[email] = Object.assign({}, user, { salt: salt, hash: await hashPassword(password, salt) });
    if (!write(LS, USERS_KEY, JSON.stringify(users))) fail("Your browser is blocking storage, so the account can't be saved.");

    saveSession({ mode: "local", user: user, expires: Date.now() + 30 * DAY }, true);
    write(LS, "athenaEmail", email);
    return user;
  }

  async function login(data) {
    var email = normEmail(data.email);
    var password = String(data.password || "");
    var remember = !!data.remember;

    if ((await detectMode()) === "server") {
      var r = await api("login", { email: email, password: password, remember: remember });
      saveSession({ mode: "server", token: r.token, user: r.user, expires: r.expiresAt }, remember);
      return r.user;
    }

    var users = readJSON(LS, USERS_KEY, {});
    var stored = users[email];
    var wrong = "Incorrect email or password.";
    if (!stored) fail(wrong);

    var hash = await hashPassword(password, stored.salt);
    if (hash !== stored.hash) fail(wrong);

    var user = publicUser(stored);
    saveSession({ mode: "local", user: user, expires: Date.now() + (remember ? 30 : 1) * DAY }, remember);
    return user;
  }

  function logout() {
    clearSession();
  }

  async function forgot(emailRaw) {
    var email = normEmail(emailRaw);

    if ((await detectMode()) === "server") {
      return api("forgot", { email: email });
    }

    var users = readJSON(LS, USERS_KEY, {});
    if (!users[email]) fail("No account found with this email.", "email");

    var code = String(parseInt(randomHex(4), 16) % 1000000);
    while (code.length < 6) code = "0" + code;

    var codes = readJSON(LS, RESET_KEY, {});
    codes[email] = { code: code, expires: Date.now() + 15 * 60 * 1000, tries: 0 };
    write(LS, RESET_KEY, JSON.stringify(codes));

    return { ok: true, demoCode: code, message: "Demo mode: no email is sent, so your code is shown here." };
  }

  async function reset(data) {
    var email = normEmail(data.email);
    var code = String(data.code || "").trim();
    var password = String(data.password || "");

    if ((await detectMode()) === "server") {
      return api("reset", { email: email, code: code, password: password });
    }

    if (password.length < 6) fail("Password must contain at least 6 characters.", "password");

    var codes = readJSON(LS, RESET_KEY, {});
    var entry = codes[email];
    var users = readJSON(LS, USERS_KEY, {});
    var bad = "Invalid or expired code.";

    if (!entry || !users[email] || entry.expires < Date.now()) fail(bad, "code");

    entry.tries += 1;
    if (entry.tries > 5) {
      delete codes[email];
      write(LS, RESET_KEY, JSON.stringify(codes));
      fail(bad, "code");
    }
    if (entry.code !== code) {
      write(LS, RESET_KEY, JSON.stringify(codes));
      fail(bad, "code");
    }

    var salt = randomHex(16);
    users[email].salt = salt;
    users[email].hash = await hashPassword(password, salt);
    write(LS, USERS_KEY, JSON.stringify(users));

    delete codes[email];
    write(LS, RESET_KEY, JSON.stringify(codes));
    return { ok: true };
  }

  window.AthenaAuth = {
    register: register,
    login: login,
    logout: logout,
    forgot: forgot,
    reset: reset,
    user: function () { var s = getSession(); return s ? s.user : null; },
    mode: detectMode
  };

  /* ---------- main page: navbar + welcome message ---------- */
  function firstName(user) {
    return String(user.name || user.email || "").trim().split(/\s+/)[0];
  }

  function showToast(title, message) {
    var box = document.createElement("div");
    box.className = "success-notification";

    var icon = document.createElement("div");
    icon.className = "success-icon";
    icon.textContent = "✓";

    var body = document.createElement("div");
    var strong = document.createElement("strong");
    strong.textContent = title;
    var p = document.createElement("p");
    p.textContent = message;
    body.appendChild(strong);
    body.appendChild(p);

    box.appendChild(icon);
    box.appendChild(body);
    document.body.appendChild(box);

    setTimeout(function () { box.classList.add("show"); }, 100);
    setTimeout(function () {
      box.classList.remove("show");
      setTimeout(function () { box.remove(); }, 400);
    }, 4500);
  }

  function renderNavbar() {
    var actions = document.querySelector(".nav-actions");
    if (!actions) return;

    var signInLink = actions.querySelector('a[href="signin.html"]');
    var joinLink = actions.querySelector('a[href="join.html"]');
    var existing = actions.querySelector("[data-athena-user]");
    if (existing) existing.remove();
    var existingOut = actions.querySelector("[data-athena-logout]");
    if (existingOut) existingOut.remove();

    var user = AthenaAuth.user();

    if (!user) {
      if (signInLink) signInLink.style.display = "";
      if (joinLink) joinLink.style.display = "";
      return;
    }

    if (signInLink) signInLink.style.display = "none";
    if (joinLink) joinLink.style.display = "none";

    var hello = document.createElement("span");
    hello.setAttribute("data-athena-user", "");
    hello.textContent = "Hi, " + firstName(user);
    hello.title = user.email;
    hello.style.cssText =
      "color:var(--gold,#c9a227);font-weight:600;font-size:14px;max-width:130px;" +
      "overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";

    var out = document.createElement("button");
    out.type = "button";
    out.setAttribute("data-athena-logout", "");
    out.className = "btn btn-primary btn-nav";
    out.textContent = "Log Out";
    out.addEventListener("click", function () {
      AthenaAuth.logout();
      renderNavbar();
      showToast("Signed out", "See you soon.");
    });

    var toggle = actions.querySelector("#themeToggle");
    if (toggle && toggle.nextSibling) {
      actions.insertBefore(hello, toggle.nextSibling);
      actions.insertBefore(out, hello.nextSibling);
    } else {
      actions.appendChild(hello);
      actions.appendChild(out);
    }
  }

  async function verifySession() {
    var s = getSession();
    if (!s || s.mode !== "server") return;
    try {
      var r = await api("me", null, s.token);
      s.user = r.user;
      var remembered = !!read(LS, SESSION_KEY);
      saveSession(s, remembered);
    } catch (e) {
      if (e.status === 401) clearSession();
    }
    renderNavbar();
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!document.querySelector('.nav-actions a[href="signin.html"]')) return;

    renderNavbar();
    verifySession();

    var params = new URLSearchParams(window.location.search);
    if (params.get("signedin") === "true") {
      var user = AthenaAuth.user();
      if (user) showToast("Welcome back", "Signed in as " + user.name + ".");
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  });
})();
