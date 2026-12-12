/* ATHENA mascot: mouth, eyes, head and blink for the chatbot robot.
   script.js calls window.athenaMascot.feed(char) for every typed letter and turns the
   "is-speaking" class on #robot while the robot talks. Load before script.js. */
(function () {
  "use strict";

  var robot = document.getElementById("robot");
  if (!robot) return;

  var mouth = robot.querySelector("#mkMouth");
  var head = robot.querySelector("#mkHead");
  var pupils = [robot.querySelector("#mkPL"), robot.querySelector("#mkPR")];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var cur = 0, target = 0, fedAt = 0, speaking = false, raf = 0;

  function draw(h) {
    var w = 9 - h * 0.2;
    mouth.setAttribute("d",
      "M" + (150 - w) + " 123Q150 129 " + (150 + w) + " 123Q150 " + (129 + 2 * h) + " " + (150 - w) + " 123Z");
  }

  function loop(now) {
    if (now - fedAt > 140) {
      /* no letter typed just now (voice only): wobble like syllables */
      target = speaking ? Math.max(0, Math.sin(now / 85) * Math.sin(now / 230 + 1) * 0.5 + 0.35) * 9 : 0;
    }
    cur += (target - cur) * 0.45;
    draw(cur);
    if (speaking || cur > 0.2) {
      raf = requestAnimationFrame(loop);
    } else {
      raf = 0;
      draw(0);
    }
  }

  function start() {
    if (!raf) raf = requestAnimationFrame(loop);
  }

  new MutationObserver(function () {
    speaking = robot.classList.contains("is-speaking");
    if (reduce) { draw(speaking ? 4 : 0); return; }
    if (speaking) start();
  }).observe(robot, { attributes: true, attributeFilter: ["class"] });

  window.athenaMascot = {
    /* one typed character: vowels open the mouth wide, other letters a little, spaces close it */
    feed: function (ch) {
      if (reduce) return;
      target = /[اويىآأإؤئةoaeiuOAEIU]/.test(ch) ? 10 : /[\s.,،!?؟:;]/.test(ch) ? 0 : 4.5;
      fedAt = performance.now();
      start();
    }
  };

  if (reduce) return;

  /* eyes follow the pointer and the head leans a little toward it */
  var pending = null, ticking = false;

  function look() {
    ticking = false;
    var e = pending;
    if (!e) return;
    var r = robot.getBoundingClientRect();
    if (!r.width) return;
    var k = r.width / 300;
    var dx = e.clientX - (r.left + 150 * k);
    var dy = e.clientY - (r.top + 100 * k);
    var d = Math.hypot(dx, dy) || 1;
    var reach = Math.min(1, d / 200);
    var px = (dx / d) * 3 * reach, py = (dy / d) * 2.2 * reach;
    pupils.forEach(function (p) { if (p) p.style.transform = "translate(" + px.toFixed(2) + "px," + py.toFixed(2) + "px)"; });
    var side = Math.max(-1, Math.min(1, dx / (window.innerWidth / 2)));
    head.style.transform = "rotate(" + (side * 4).toFixed(2) + "deg)";
  }

  window.addEventListener("pointermove", function (e) {
    pending = e;
    if (!ticking) { ticking = true; requestAnimationFrame(look); }
  }, { passive: true });

  /* blink now and then */
  (function blinkLater() {
    setTimeout(function () {
      robot.classList.add("is-blinking");
      setTimeout(function () {
        robot.classList.remove("is-blinking");
        blinkLater();
      }, 130);
    }, 2500 + Math.random() * 3500);
  })();
})();
