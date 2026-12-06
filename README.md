# ATHENA - Combat Sports Platform

A combat sports website with working accounts (sign up, sign in, log out, forgot password).

## Run it

1. Install Node.js (version 18 or newer) from https://nodejs.org
2. Open a terminal inside this project folder
3. Run:

```
npm install
npm start
```

4. Open http://localhost:3000

Accounts are saved in `server/data/users.json`. Passwords are hashed (bcrypt) and never stored as plain text.

## Forgot password

No email service is connected. The reset code is printed in the terminal window,
and when you use the site on the same computer it is also shown on the page.

## Without the server

If you open `index.html` directly (or host the site on a static host), accounts still work,
but they are demo accounts saved only in that browser.

## Folder guide

- `index.html`, `styles.css`, `script.js` - main page
- `boxing.*` - boxing page
- `bjj.html`, `judo.html`, `karate.html`, `kickboxing.html`, `mma.html`, `muaythai.html`, `wrestling.html` with `sport.css` / `sport.js` - the other discipline pages
- `signin.*`, `join.*`, `stylesignin.css` - account pages
- `auth.js` - account logic shared by the pages
- `server/server.js` - the server and account API
