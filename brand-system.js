/* ATHENA shared theme controller */
(function () {
  "use strict";
  var KEY = "athena-theme";
  function readTheme() {
    try { return localStorage.getItem(KEY) || localStorage.getItem("athenaTheme") || "dark"; }
    catch (e) { return "dark"; }
  }
  function applyTheme(theme) {
    var light = theme === "light";
    document.body.classList.toggle("light-mode", light);
    document.body.classList.toggle("light", light);
    document.documentElement.dataset.theme = light ? "light" : "dark";
    document.documentElement.style.colorScheme = light ? "light" : "dark";
    try {
      localStorage.setItem(KEY, light ? "light" : "dark");
      localStorage.setItem("athenaTheme", light ? "light" : "dark");
    } catch (e) {}
    var toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", light ? "true" : "false");
      toggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
      var icon = document.getElementById("themeIcon");
      if (icon) icon.textContent = light ? "☾" : "☀";
    }
  }
  applyTheme(readTheme());
  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("themeToggle");
    if (!toggle) return;
    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      var light = !document.body.classList.contains("light-mode") && !document.body.classList.contains("light");
      applyTheme(light ? "light" : "dark");
    }, true);
    applyTheme(readTheme());
  });
})();