/* Athena shared behaviour: owl loader, scroll fade, theme memory. Load in <head>. */
(function () {
  "use strict";
  var root = document.documentElement;

  /* loader */
  var loader = document.createElement("div");
  loader.id = "athenaLoader";
  loader.setAttribute("aria-hidden", "true");
  loader.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="25 25 150 185"><path d="M42 34 76 50Q100 40 124 50L158 34 152 80Q166 106 160 136Q150 184 100 190Q50 184 40 136Q34 106 48 80Z" fill="#c9a227"/><path d="M41 104Q30 150 76 180Q52 140 58 108Z" fill="#9c7a17"/><path d="M159 104Q170 150 124 180Q148 140 142 108Z" fill="#9c7a17"/><g class="owl-eyes"><circle cx="76" cy="85" r="26" fill="#f6e7b0"/><circle cx="124" cy="85" r="26" fill="#f6e7b0"/><circle cx="76" cy="85" r="15" fill="#0a0a0a"/><circle cx="124" cy="85" r="15" fill="#0a0a0a"/><circle cx="81" cy="80" r="4.5" fill="#fff"/><circle cx="129" cy="80" r="4.5" fill="#fff"/></g><path d="M100 96 110 106 100 124 90 106Z" fill="#7a5d0c"/><path d="M77.0 128q6 12 12 0z" fill="#8f6f14"/><path d="M94.0 128q6 12 12 0z" fill="#8f6f14"/><path d="M111.0 128q6 12 12 0z" fill="#8f6f14"/><path d="M68.5 143q6 12 12 0z" fill="#8f6f14"/><path d="M85.5 143q6 12 12 0z" fill="#8f6f14"/><path d="M102.5 143q6 12 12 0z" fill="#8f6f14"/><path d="M119.5 143q6 12 12 0z" fill="#8f6f14"/><path d="M77.0 158q6 12 12 0z" fill="#8f6f14"/><path d="M94.0 158q6 12 12 0z" fill="#8f6f14"/><path d="M111.0 158q6 12 12 0z" fill="#8f6f14"/><path d="M72 186h10v10H72zM118 186h10v10h-10z" fill="#e5c45a"/><rect x="34" y="194" width="132" height="7" rx="3.5" fill="#e5c45a"/></svg><span>ATHENA</span>';
  root.appendChild(loader);
  var started = Date.now();
  function hide() {
    setTimeout(function () { loader.classList.add("done"); }, Math.max(0, 900 - (Date.now() - started)));
  }
  window.addEventListener("load", hide);
  setTimeout(hide, 3000);   /* never wait for a slow image */

  /* one theme choice for every page (the page scripts use two different keys) */
  var KEYS = ["athena-theme", "athenaTheme"];
  try {
    var saved = localStorage.getItem(KEYS[0]) || localStorage.getItem(KEYS[1]);
    if (saved) KEYS.forEach(function (k) { localStorage.setItem(k, saved); });
  } catch (e) { /* storage blocked */ }

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.classList.add("athena-toggle");
      toggle.setAttribute("aria-label", "Toggle light or dark mode");
      /* sun / moon icons (the page scripts keep switching the body class as before) */
      toggle.innerHTML =
        '<span class="icon icon--moon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z"/></svg></span>' +
        '<span class="icon icon--sun"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/></svg></span>';
      /* old page scripts write an emoji into the button - ignore that so the icons stay */
      try {
        Object.defineProperty(toggle, "textContent", { configurable: true, get: function () { return ""; }, set: function () {} });
      } catch (e) {}
      var sync = function () {
        var light = document.body.matches(".light, .light-mode");
        toggle.setAttribute("aria-pressed", light ? "true" : "false");
        return light;
      };
      sync();
      toggle.addEventListener("click", function () {
        setTimeout(function () {
          var light = sync();
          try { KEYS.forEach(function (k) { localStorage.setItem(k, light ? "light" : "dark"); }); } catch (e) {}
        }, 0);
      });
    }

    /* back to top button (every page) */
    var up = document.createElement("button");
    up.type = "button";
    up.className = "back-top";
    up.setAttribute("aria-label", "Back to top");
    up.innerHTML = '<svg viewBox="0 0 384 512" aria-hidden="true"><path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>';
    document.body.appendChild(up);
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function toggleUp() { up.classList.toggle("show", window.scrollY > 500); }
    window.addEventListener("scroll", toggleUp, { passive: true });
    toggleUp();
    up.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

    /* small message at the bottom of the screen */
    var toastTimer;
    window.athenaToast = function (text) {
      var t = document.querySelector(".athena-toast");
      if (!t) {
        t = document.createElement("div");
        t.className = "athena-toast";
        t.setAttribute("role", "status");
        document.body.appendChild(t);
      }
      t.textContent = text;
      void t.offsetWidth;
      t.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
    };

    /* fade sections in as they enter the screen, out again when they leave */
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle("fx-in", en.isIntersecting); });
    }, { rootMargin: "0px 0px -60px 0px" });
    document.querySelectorAll("body > section:not(.hero), body > footer, main > section").forEach(function (el) {
      el.classList.add("fx");
      io.observe(el);
    });

    /* the opening screen fades away as you scroll down */
    var hero = document.querySelector("#home .hero-content");
    if (hero && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.addEventListener("scroll", function () {
        hero.style.opacity = Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.75));
      }, { passive: true });
    }
  });
})();
