/*
 * ATHENA - disciplines intro
 * 1. A fist punches across the screen (plays once, with shake, flash,
 *    shock waves and debris).
 * 2. While you scroll, a hand wrap winds around it. Each turn has one
 *    discipline printed on it and shows its details in the card.
 */
(function () {
  "use strict";

  var track = document.getElementById("disciplines");
  var stage = document.getElementById("fxStage");
  if (!track || !stage || !track.classList.contains("fx-track")) return;

  /* people who asked for less motion get the plain grid below */
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!Element.prototype.animate) return;

  var root = document.documentElement;
  root.classList.add("fx-on");

  var NS = "http://www.w3.org/2000/svg";

  var SPORTS = [
    { name: "Boxing",     href: "boxing.html",     tags: ["Striking", "Olympic"],      desc: "The sweet science. Footwork, head movement, and the pursuit of the perfect punch." },
    { name: "MMA",        href: "mma.html",        tags: ["Hybrid", "Full contact"],   desc: "The complete fighter. Striking, grappling, and everything in between." },
    { name: "Muay Thai",  href: "muaythai.html",   tags: ["Striking", "Clinch"],       desc: "The art of eight limbs. Fists, elbows, knees, and shins as weapons." },
    { name: "BJJ",        href: "bjj.html",        tags: ["Grappling", "Ground"],      desc: "The gentle art. Leverage and technique to submit any opponent." },
    { name: "Wrestling",  href: "wrestling.html",  tags: ["Grappling", "Olympic"],     desc: "The oldest sport. Control, takedowns, and dominance." },
    { name: "Kickboxing", href: "kickboxing.html", tags: ["Striking", "Full contact"], desc: "Punches meet kicks. Dutch style, K-1 rules, pure excitement." },
    { name: "Judo",       href: "judo.html",       tags: ["Grappling", "Olympic"],     desc: "The gentle way. Throws, pins, and submissions with gi." },
    { name: "Karate",     href: "karate.html",     tags: ["Striking", "Traditional"],  desc: "Empty hand. Precision strikes and the discipline of the dojo." }
  ];

  var fist = document.getElementById("fxFist");
  var shake = document.getElementById("fxShake");
  var flash = document.getElementById("fxFlash");
  var speed = document.getElementById("fxSpeed");
  var burst = document.getElementById("fxBurst");
  var bandsLayer = document.getElementById("fxBands");
  var defs = document.querySelector("#fxArt defs");

  var card = document.getElementById("fxCard");
  var elCount = document.getElementById("fxCount");
  var elName = document.getElementById("fxName");
  var elDesc = document.getElementById("fxDesc");
  var elTags = document.getElementById("fxTags");
  var elLink = document.getElementById("fxLink");
  var rail = document.getElementById("fxRail");

  var IMPACT = { x: 1176, y: 470 };
  var BAND_LEN = 540;       /* length of one band */
  var BAND_START = 300;     /* x of the first band */
  var BAND_STEP = 88;       /* distance between bands */

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function svg(tag, attrs) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  }

  /* ---------- build the bands (one per discipline) ---------- */
  var clipRects = [];
  var folds = [];

  SPORTS.forEach(function (sport, i) {
    var clip = svg("clipPath", { id: "fxClip" + i });
    var rect = svg("rect", { x: -62, y: -BAND_LEN / 2, width: 124, height: 0 });
    clip.appendChild(rect);
    defs.appendChild(clip);
    clipRects.push(rect);

    var band = svg("g", {
      transform: "translate(" + (BAND_START + i * BAND_STEP) + " 470) rotate(14)"
    });

    var body = svg("g", { "clip-path": "url(#fxClip" + i + ")" });
    body.appendChild(svg("rect", { x: -52, y: -BAND_LEN / 2, width: 104, height: BAND_LEN, fill: "url(#fxBand)" }));
    body.appendChild(svg("rect", { x: -52, y: -BAND_LEN / 2, width: 104, height: BAND_LEN, fill: "url(#fxWeave)" }));
    body.appendChild(svg("rect", { x: -52, y: -BAND_LEN / 2, width: 5, height: BAND_LEN, fill: "#f6ebce", opacity: "0.4" }));
    body.appendChild(svg("rect", { x: 47, y: -BAND_LEN / 2, width: 5, height: BAND_LEN, fill: "#f6ebce", opacity: "0.4" }));

    var text = svg("text", { transform: "rotate(-90)", x: 0, y: 14, "class": "fx-band-text" });
    text.textContent = sport.name;
    body.appendChild(text);

    band.appendChild(body);

    /* the bright edge of the wrap that is still being wound */
    var fold = svg("rect", { x: -54, y: -BAND_LEN / 2, width: 108, height: 9, fill: "#f6ebce", opacity: "0" });
    band.appendChild(fold);
    folds.push(fold);

    bandsLayer.appendChild(band);

    var dot = document.createElement("span");
    rail.appendChild(dot);
  });

  var railDots = rail.querySelectorAll("span");

  /* ---------- the card that describes the current discipline ---------- */
  var activeIndex = -2;

  function showInfo(index) {
    if (index === activeIndex) return;
    activeIndex = index;

    elTags.textContent = "";

    if (index < 0) {
      elCount.textContent = "8 DISCIPLINES";
      elName.textContent = "One wrap. Eight paths.";
      elDesc.textContent = "Scroll to wrap the hand. Each turn reveals one discipline.";
      elLink.hidden = true;
    } else {
      var s = SPORTS[index];
      elCount.textContent = ("0" + (index + 1)).slice(-2) + " / 08";
      elName.textContent = s.name;
      elDesc.textContent = s.desc;
      s.tags.forEach(function (t) {
        var span = document.createElement("span");
        span.textContent = t;
        elTags.appendChild(span);
      });
      elLink.hidden = false;
      elLink.href = s.href;
      elLink.textContent = "Explore " + s.name;
    }

    card.classList.remove("is-swap");
    void card.offsetWidth;
    card.classList.add("is-swap");

    railDots.forEach(function (dot, i) {
      dot.classList.toggle("is-on", i <= index);
    });
  }

  /* ---------- scroll: wind the bands ---------- */
  var progress = 0;
  var punchStarted = false;
  var punchDone = false;
  var ticking = false;

  function renderBands(p) {
    var start = 0.03;
    var slot = 0.115;
    var active = -1;

    SPORTS.forEach(function (_, i) {
      var bp = clamp((p - start - i * slot) / (slot * 0.8), 0, 1);

      clipRects[i].setAttribute("height", (BAND_LEN * bp).toFixed(1));

      var edge = -BAND_LEN / 2 + BAND_LEN * bp - 5;
      folds[i].setAttribute("y", edge.toFixed(1));
      folds[i].setAttribute("opacity", bp > 0 && bp < 1 ? "0.75" : "0");

      if (bp > 0.35) active = i;
    });

    showInfo(active);

    /* the hand drifts a little as it is wrapped */
    if (punchDone) {
      fist.style.transform = "translate(0px, " + (-p * 18).toFixed(1) + "px)";
    }
  }

  function update() {
    ticking = false;

    var rect = track.getBoundingClientRect();
    var total = track.offsetHeight - window.innerHeight;
    progress = clamp(-rect.top / total, 0, 1);

    if (!punchStarted && rect.bottom > 0) {
      if (rect.top < -window.innerHeight * 0.15) {
        /* page was opened already scrolled down: skip straight to the wrap */
        skipPunch();
      } else if (rect.top <= window.innerHeight * 0.4) {
        startPunch();
      }
    }

    renderBands(punchDone ? progress : 0);
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  /* ---------- the punch ---------- */
  function addSpeedLines() {
    speed.textContent = "";

    for (var i = 0; i < 18; i++) {
      var y = rand(230, 720);
      var line = svg("line", {
        x1: -300, y1: y, x2: rand(500, 1100), y2: y,
        "stroke-width": rand(2, 6), "stroke-linecap": "round", opacity: "0"
      });
      line.style.stroke = "var(--text)";
      speed.appendChild(line);

      line.animate(
        [
          { transform: "translateX(-500px)", opacity: 0 },
          { transform: "translateX(500px)", opacity: 0.55, offset: 0.4 },
          { transform: "translateX(1900px)", opacity: 0 }
        ],
        { duration: 520, delay: 180 + Math.random() * 380, easing: "ease-in", fill: "both" }
      );
    }
  }

  function shakeScreen() {
    var frames = [];
    for (var i = 0; i < 14; i++) {
      var power = 26 * (1 - i / 14);
      frames.push({ transform: "translate(" + rand(-power, power).toFixed(1) + "px," + rand(-power, power).toFixed(1) + "px)" });
    }
    frames.push({ transform: "translate(0,0)" });
    shake.animate(frames, { duration: 600, easing: "linear" });
  }

  function impact() {
    shakeScreen();

    flash.animate([{ opacity: 0.85 }, { opacity: 0 }], { duration: 420, easing: "ease-out" });

    /* shock waves */
    [0, 110, 230].forEach(function (delay) {
      var ring = svg("circle", { cx: IMPACT.x, cy: IMPACT.y, r: 24, fill: "none", "stroke-width": 12 });
      ring.style.stroke = "var(--gold)";
      ring.style.transformBox = "fill-box";
      ring.style.transformOrigin = "center";
      burst.appendChild(ring);

      var a = ring.animate(
        [{ transform: "scale(0.4)", opacity: 0.95 }, { transform: "scale(13)", opacity: 0 }],
        { duration: 850, delay: delay, easing: "cubic-bezier(0.1, 0.7, 0.3, 1)", fill: "both" }
      );
      a.onfinish = function () { ring.remove(); };
    });

    /* star burst */
    var points = [];
    for (var i = 0; i < 24; i++) {
      var r = i % 2 === 0 ? 210 : 80;
      var ang = (Math.PI * 2 * i) / 24;
      points.push((IMPACT.x + Math.cos(ang) * r).toFixed(1) + "," + (IMPACT.y + Math.sin(ang) * r).toFixed(1));
    }
    var star = svg("polygon", { points: points.join(" "), fill: "#f6ebce" });
    star.style.transformBox = "fill-box";
    star.style.transformOrigin = "center";
    burst.appendChild(star);
    star.animate(
      [{ transform: "scale(0.2)", opacity: 1 }, { transform: "scale(1.5)", opacity: 0 }],
      { duration: 460, easing: "ease-out", fill: "both" }
    ).onfinish = function () { star.remove(); };

    /* debris */
    for (var d = 0; d < 26; d++) {
      var chip = svg("rect", { x: IMPACT.x, y: IMPACT.y, width: rand(8, 20), height: rand(5, 11), fill: d % 3 === 0 ? "#c14747" : "#f6ebce" });
      chip.style.transformBox = "fill-box";
      chip.style.transformOrigin = "center";
      burst.appendChild(chip);

      var dx = rand(120, 760);
      var dy = rand(-380, 380);
      chip.animate(
        [
          { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
          { transform: "translate(" + dx + "px," + dy + "px) rotate(" + rand(-540, 540) + "deg)", opacity: 0 }
        ],
        { duration: rand(650, 1100), easing: "cubic-bezier(0.1, 0.8, 0.3, 1)", fill: "both" }
      ).onfinish = (function (el) { return function () { el.remove(); }; })(chip);
    }

    root.classList.add("fx-punched");
  }

  function startPunch() {
    punchStarted = true;
    addSpeedLines();

    var slam = fist.animate(
      [
        { transform: "translateX(-2700px)", offset: 0,    easing: "ease-out" },
        { transform: "translateX(-2790px)", offset: 0.22, easing: "cubic-bezier(0.9, 0, 1, 0.35)" },
        { transform: "translateX(0px)",     offset: 0.46, easing: "ease-out" },
        { transform: "translateX(36px)",    offset: 0.54, easing: "ease-in-out" },
        { transform: "translateX(-12px)",   offset: 0.74, easing: "ease-in-out" },
        { transform: "translateX(0px)",     offset: 1 }
      ],
      { duration: 1500, fill: "forwards" }
    );

    setTimeout(impact, 1500 * 0.46);

    slam.onfinish = function () {
      punchDone = true;
      slam.cancel();
      fist.style.transform = "translate(0px, 0px)";
      update();
    };
  }

  function skipPunch() {
    punchStarted = true;
    punchDone = true;
    root.classList.add("fx-punched");
    fist.style.transform = "translate(0px, 0px)";
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
