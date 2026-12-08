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
      toggle.setAttribute("aria-label", "Toggle light or dark mode");
      toggle.addEventListener("click", function () {
        setTimeout(function () {
          var light = document.body.matches(".light, .light-mode");
          try { KEYS.forEach(function (k) { localStorage.setItem(k, light ? "light" : "dark"); }); } catch (e) {}
        }, 0);
      });
    }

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
