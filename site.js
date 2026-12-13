/* AlexGameDev — общий скрипт для всех страниц сайта.
   Каждый блок проверяет, есть ли нужные элементы на странице, поэтому один файл подходит везде. */
(function () {
  var EMAIL = "aleksssivcimovic@gmail.com";
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;

  /* Хедер: фон при скролле + мобильное меню */
  var header = $("header"), burger = $("burger");
  function onScroll() { if (header) header.classList.toggle("solid", window.scrollY > 12 || header.classList.contains("open") || !document.querySelector(".hero")); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (burger) burger.addEventListener("click", function () {
    var open = header.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    onScroll();
  });

  /* Выпадающее меню «Проекты»: на ПК — наведение, на сенсорных экранах — нажатие */
  var dd = $("ddProjects");
  if (dd) {
    var ddBtn = dd.querySelector(".dd-btn");
    ddBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = dd.classList.toggle("open");
      ddBtn.setAttribute("aria-expanded", open);
    });
    document.addEventListener("click", function (e) { if (!dd.contains(e.target)) { dd.classList.remove("open"); ddBtn.setAttribute("aria-expanded", "false"); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { dd.classList.remove("open"); ddBtn.setAttribute("aria-expanded", "false"); } });
  }

  /* Прелоадер (только на главной) */
  var loader = $("loader");
  if (loader) {
    var hideLoader = function () { loader.classList.add("hide"); };
    window.addEventListener("load", function () { setTimeout(hideLoader, 900); });
    setTimeout(hideLoader, 2500);
  }

  /* Появление при скролле + прогресс-бары */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("visible");
      en.target.querySelectorAll("[data-progress]").forEach(function (b) { b.style.width = b.dataset.progress + "%"; });
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -60px 0px" });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  /* прогресс-бары вне .reveal (страницы игр) */
  var bio = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.style.width = en.target.dataset.progress + "%"; bio.unobserve(en.target); } });
  });
  document.querySelectorAll("[data-progress]").forEach(function (b) { if (!b.closest(".reveal")) bio.observe(b); });

  /* Полоса прогресса прокрутки */
  var sb = $("scrollbar");
  if (sb) window.addEventListener("scroll", function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    sb.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")";
  }, { passive: true });

  /* Копирование email + уведомление */
  var toast = $("toast"), toastText = $("toastText"), tTimer;
  function showToast(msg) {
    if (!toast) return;
    toastText.textContent = msg; toast.classList.add("show");
    clearTimeout(tTimer); tTimer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
  }
  function fallbackCopy() {
    var ta = document.createElement("textarea");
    ta.value = EMAIL; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    showToast(ok ? "Email скопирован в буфер обмена" : "Email: " + EMAIL);
  }
  var copyBtn = $("copyEmail");
  if (copyBtn) copyBtn.addEventListener("click", function () {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(EMAIL).then(function () { showToast("Email скопирован в буфер обмена"); }, fallbackCopy);
    else fallbackCopy();
  });

  /* Лайтбокс: листает картинки той галереи, по которой кликнули */
  var lb = $("lightbox"), lbImg = $("lbImg"), lbCap = $("lbCap"), cur = 0, list = [];
  if (lb) {
    var show = function () { var it = list[cur]; lbImg.src = it.src; lbImg.alt = lbCap.textContent = it.cap; };
    var openLb = function (items, i) { list = items; cur = (i + list.length) % list.length; show(); lb.classList.add("open"); document.body.classList.add("lock"); };
    var step = function (d) { if (!list.length) return; cur = (cur + d + list.length) % list.length; show(); };
    var closeLb = function () { lb.classList.remove("open"); document.body.classList.remove("lock"); };
    document.querySelectorAll("[data-gallery]").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var sh = e.target.closest(".shot"); if (!sh) return;
        var items = Array.prototype.slice.call(g.querySelectorAll(".shot")).map(function (x) { return { el: x, src: x.dataset.src, cap: x.dataset.caption }; }), i = 0;
        items.forEach(function (it, k) { if (it.el === sh) i = k; });
        openLb(items, i);
      });
    });
    document.querySelectorAll("[data-zoom]").forEach(function (el) {
      el.addEventListener("click", function () { openLb([{ src: el.dataset.zoom, cap: el.dataset.caption }], 0); });
    });
    lb.addEventListener("click", function (e) {
      var a = e.target.getAttribute("data-lb");
      if (a === "prev") step(-1); else if (a === "next") step(1); else if (a === "close" || e.target === lb) closeLb();
    });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLb(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1);
    });
  }

  /* Progger Simulator: переключатель HTML / Godot (в адресе: #html / #godot) */
  (function () {
    var big = $("big"), sw = $("engineSwitch");
    if (!big || !sw) return;
    var pv = $("pv"), teaserVid = document.querySelector(".pane-html .sc-media video");
    function setMode(m, push) {
      big.dataset.mode = sw.dataset.mode = m;
      sw.querySelectorAll(".eng").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.mode === m); });
      document.querySelectorAll("#big .pane").forEach(function (p) { p.classList.toggle("on", p.id === "pane-" + m); });
      document.querySelectorAll("#pane-" + m + " [data-progress]").forEach(function (b) { b.style.width = "0"; void b.offsetWidth; b.style.width = b.dataset.progress + "%"; });
      if (m === "html") { if (teaserVid) teaserVid.play().catch(function () {}); }
      else { if (teaserVid) teaserVid.pause(); if (pv && !pv.paused) pv.pause(); }
      if (push && history.replaceState) history.replaceState(null, "", "#" + m);
    }
    sw.querySelectorAll(".eng").forEach(function (b) { b.addEventListener("click", function () { setMode(b.dataset.mode, true); }); });
    function fromHash() {
      var h = location.hash;
      if (h === "#html" || h === "#big-html" || h === "#video") setMode("html");
      else if (h === "#godot" || h === "#big-godot") setMode("godot");
    }
    fromHash(); window.addEventListener("hashchange", fromHash);
  })();

  /* Видеоплеер (HTML-бета) */
  (function () {
    var pl = $("player"), v = $("pv");
    if (!pl || !v) return;
    var track = $("pTrack"), fill = $("pFill"), knob = $("pKnob"), buf = $("pBuf"), tip = $("pTip"), timeEl = $("pTime"), chapEl = $("pChap");
    var chaps = Array.prototype.slice.call(document.querySelectorAll(".chap"));
    var PLAY = '<path d="M8 5.5v13l11-6.5z"/>', PAUSE = '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>';
    function fmt(t) { t = Math.max(0, Math.floor(t || 0)); var m = Math.floor(t / 60), s = t % 60; return m + ":" + (s < 10 ? "0" : "") + s; }
    function toggle() { if (v.paused) v.play(); else v.pause(); }
    v.volume = 0.8;
    v.addEventListener("click", toggle); $("pBig").addEventListener("click", toggle); $("pPlay").addEventListener("click", toggle);
    v.addEventListener("play", function () { pl.classList.add("playing"); $("pPlayIco").innerHTML = PAUSE; });
    v.addEventListener("pause", function () { pl.classList.remove("playing"); $("pPlayIco").innerHTML = PLAY; });
    $("pBack").addEventListener("click", function () { v.currentTime = Math.max(0, v.currentTime - 10); });
    $("pFwd").addEventListener("click", function () { v.currentTime = Math.min(v.duration || 0, v.currentTime + 10); });
    $("pMute").addEventListener("click", function () { v.muted = !v.muted; $("pWave").style.opacity = v.muted ? 0 : 1; $("pVol").value = v.muted ? 0 : v.volume; });
    $("pVol").addEventListener("input", function (e) { v.volume = +e.target.value; v.muted = v.volume === 0; $("pWave").style.opacity = v.muted ? 0 : 1; });
    var speeds = [1, 1.5, 2, 0.5], si = 0;
    $("pSpeed").addEventListener("click", function () { si = (si + 1) % speeds.length; v.playbackRate = speeds[si]; this.textContent = speeds[si] + "×"; });
    $("pFull").addEventListener("click", function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (pl.requestFullscreen) pl.requestFullscreen();
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    });
    function update() {
      var d = v.duration || 0, k = d ? v.currentTime / d : 0;
      fill.style.width = knob.style.left = (k * 100) + "%";
      timeEl.textContent = fmt(v.currentTime) + " / " + fmt(d);
      var c = null;
      chaps.forEach(function (x) { if (v.currentTime >= +x.dataset.t) c = x; });
      chaps.forEach(function (x) { x.classList.toggle("active", x === c); });
      chapEl.textContent = c ? "• " + c.lastChild.textContent : "";
    }
    v.addEventListener("timeupdate", update); v.addEventListener("loadedmetadata", update);
    v.addEventListener("progress", function () { if (v.buffered.length && v.duration) buf.style.width = (v.buffered.end(v.buffered.length - 1) / v.duration * 100) + "%"; });
    function pos(e) { var r = track.getBoundingClientRect(); return Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1); }
    var dragging = false;
    track.addEventListener("pointerdown", function (e) { dragging = true; track.setPointerCapture(e.pointerId); v.currentTime = pos(e) * (v.duration || 0); });
    track.addEventListener("pointermove", function (e) { var k = pos(e); tip.style.left = (k * 100) + "%"; tip.textContent = fmt(k * (v.duration || 0)); if (dragging) v.currentTime = k * (v.duration || 0); });
    track.addEventListener("pointerup", function () { dragging = false; });
    chaps.forEach(function (c) { c.addEventListener("click", function () { v.currentTime = +c.dataset.t; v.play(); }); });
    var idleT;
    function wake() { pl.classList.remove("idle"); clearTimeout(idleT); idleT = setTimeout(function () { pl.classList.add("idle"); }, 2500); }
    pl.addEventListener("mousemove", wake); pl.addEventListener("touchstart", wake, { passive: true });
    document.addEventListener("keydown", function (e) {
      if (!pl.offsetParent) return;
      var r = pl.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
      if (e.code === "Space" && !document.querySelector(".lightbox.open")) { e.preventDefault(); toggle(); }
    });
  })();

  /* Главная: hero — свечение, параллакс, частицы, анимация слов */
  var hero = $("hero");
  if (hero) {
    var far = $("layerFar"), near = $("layerNear");
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      hero.style.setProperty("--mx", (x * 100) + "%"); hero.style.setProperty("--my", (y * 100) + "%");
      far.style.transform = "translate(" + ((0.5 - x) * 36) + "px," + ((0.5 - y) * 28) + "px)";
      near.style.transform = "translate(" + ((x - 0.5) * 72) + "px," + ((y - 0.5) * 48) + "px)";
    });
    hero.addEventListener("mouseleave", function () { far.style.transform = near.style.transform = "translate(0,0)"; });
    document.querySelectorAll("#title .w").forEach(function (w, i) { w.style.animationDelay = (1.0 + i * 0.09) + "s" + (w.classList.contains("grad-anim") ? ", 0s" : ""); });

    var cv = $("particles"), ctx = cv.getContext("2d"), pts = [], mouse = { x: -9999, y: -9999 }, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function sizeCanvas() {
      var r = hero.getBoundingClientRect();
      cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(90, Math.floor(r.width * r.height / 16000)); pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * r.width, y: Math.random() * r.height, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6, c: Math.random() < .5 ? "139,92,246" : "59,130,246" });
    }
    sizeCanvas(); window.addEventListener("resize", sizeCanvas);
    hero.addEventListener("mousemove", function (e) { var r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener("mouseleave", function () { mouse.x = mouse.y = -9999; });
    var heroVisible = true;
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; }).observe(hero);
    var draw = function () {
      requestAnimationFrame(draw);
      if (!heroVisible) return;
      var w = cv.width / dpr, h = cv.height / dpr;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i], dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 180) { p.x += dx * .012; p.y += dy * .012; }
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = "rgba(" + p.c + ",.9)"; ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], ex = p.x - q.x, ey = p.y - q.y, e2 = ex * ex + ey * ey;
          if (e2 < 15000) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.strokeStyle = "rgba(139,92,246," + (0.22 * (1 - e2 / 15000)) + ")"; ctx.lineWidth = 1; ctx.stroke(); }
        }
        if (d < 160) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.strokeStyle = "rgba(59,130,246," + (0.35 * (1 - d / 160)) + ")"; ctx.stroke(); }
      }
    };
    if (!reduce) draw();
  }

  /* Счётчики */
  var cio = new IntersectionObserver(function (en) {
    en.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || "", start = null, from = to > 1000 ? to - 40 : 0;
      (function stepC(t) { if (!start) start = t; var k = Math.min((t - start) / 1600, 1), v = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * v) + suf; if (k < 1) requestAnimationFrame(stepC); })(performance.now());
      cio.unobserve(el);
    });
  });
  document.querySelectorAll("[data-count]").forEach(function (el) { cio.observe(el); });

  if (fine && !reduce) {
    /* 3D-наклон карточек игр с бликом */
    document.querySelectorAll(".game").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.classList.add("tilting");
        card.style.transform = "rotateY(" + ((x - .5) * 12) + "deg) rotateX(" + ((.5 - y) * 10) + "deg) translateY(-6px) scale(1.02)";
        card.style.setProperty("--gx", x * 100 + "%"); card.style.setProperty("--gy", y * 100 + "%");
      });
      card.addEventListener("mouseleave", function () { card.classList.remove("tilting"); card.style.transform = ""; });
    });
    /* Магнитные кнопки */
    document.querySelectorAll(".magnetic").forEach(function (b) {
      b.addEventListener("mousemove", function (e) { var r = b.getBoundingClientRect(); b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .3) + "px," + ((e.clientY - r.top - r.height / 2) * .4) + "px)"; });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });
  }

  /* Подсветка под курсором на стеклянных карточках */
  document.querySelectorAll(".spot").forEach(function (el) {
    el.addEventListener("mousemove", function (e) { var r = el.getBoundingClientRect(); el.style.setProperty("--sx", e.clientX - r.left + "px"); el.style.setProperty("--sy", e.clientY - r.top + "px"); });
  });
})();
