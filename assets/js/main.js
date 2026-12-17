/* RK realtor — site behaviour. No libraries, no trackers, no network calls. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Page-loaded state (hero headline animation)
  requestAnimationFrame(function () { document.body.classList.add('loaded'); });

  // Current year in footer
  var y = document.querySelectorAll('[data-year]');
  for (var i = 0; i < y.length; i++) y[i].textContent = String(new Date().getFullYear());

  // Sticky header shadow
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 30); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var scrim = document.querySelector('.nav-scrim');
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (toggle) toggle.addEventListener('click', function () { setNav(!document.body.classList.contains('nav-open')); });
  if (scrim) scrim.addEventListener('click', function () { setNav(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
  var navLinks = document.querySelectorAll('.site-nav a');
  for (var n = 0; n < navLinks.length; n++) navLinks[n].addEventListener('click', function () { setNav(false); });

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    for (var r = 0; r < items.length; r++) io.observe(items[r]);
  } else {
    for (var k = 0; k < items.length; k++) items[k].classList.add('in');
  }

  // Copy-to-clipboard for phone / e-mail (handy for international visitors)
  var copyBtns = document.querySelectorAll('[data-copy]');
  for (var c = 0; c < copyBtns.length; c++) {
    copyBtns[c].addEventListener('click', function (e) {
      e.preventDefault();
      var btn = e.currentTarget, text = btn.getAttribute('data-copy'), label = btn.textContent;
      function done() { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = label; }, 1600); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      }
    });
  }

  // "Gold dust" — a gentle sparkle on glossy panels (the RK magic)
  var canvases = document.querySelectorAll('canvas.dust');
  if (reduce || !canvases.length) return;
  Array.prototype.forEach.call(canvases, function (cv) {
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), parts = [], running = false, raf = 0;
    function size() {
      var rect = cv.getBoundingClientRect();
      w = rect.width; h = rect.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(70, (w * h) / 9000));
      parts = [];
      for (var p = 0; p < count; p++) parts.push(make(true));
    }
    function make(anywhere) {
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 10,
        r: Math.random() * 1.4 + 0.3,
        vy: Math.random() * 0.25 + 0.06,
        vx: (Math.random() - 0.5) * 0.12,
        t: Math.random() * Math.PI * 2,
        s: Math.random() * 0.02 + 0.008
      };
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (var p = 0; p < parts.length; p++) {
        var d = parts[p];
        d.y -= d.vy; d.x += d.vx; d.t += d.s;
        if (d.y < -10) parts[p] = d = make(false);
        var a = 0.25 + 0.55 * Math.abs(Math.sin(d.t));
        ctx.beginPath();
        ctx.fillStyle = 'rgba(232,206,160,' + a.toFixed(3) + ')';
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        if (d.r > 1.35) {
          ctx.strokeStyle = 'rgba(240,220,180,' + (a * 0.5).toFixed(3) + ')';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(d.x - d.r * 3, d.y); ctx.lineTo(d.x + d.r * 3, d.y);
          ctx.moveTo(d.x, d.y - d.r * 3); ctx.lineTo(d.x, d.y + d.r * 3);
          ctx.stroke();
        }
      }
      if (running) raf = requestAnimationFrame(frame);
    }
    size();
    window.addEventListener('resize', function () { size(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var vis = en[0].isIntersecting;
        if (vis && !running) { running = true; raf = requestAnimationFrame(frame); }
        else if (!vis && running) { running = false; cancelAnimationFrame(raf); }
      }).observe(cv);
    } else { running = true; frame(); }
  });
})();
