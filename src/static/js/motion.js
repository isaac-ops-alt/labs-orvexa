// ════════════════════════════════
//  MOTION ENGINE
// ════════════════════════════════
const RM   = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const navEl = document.getElementById('nav');
const navLinksEl = document.getElementById('navLinks');

// ── INTRO ── homepage: the logo assembles, then an iris opens onto the page.
// The hero and the entrances wait for 'opened'. Short on a repeat visit in the same session.
(function() {
  const loader = document.getElementById('loader');
  const open = () => { document.body.classList.add('loaded'); document.dispatchEvent(new Event('opened')); };
  if (!loader) { open(); return; }
  const quick = RM || document.documentElement.classList.contains('quick');
  const MIN = quick ? 250 : 1600, MAX = quick ? 800 : 2800, t0 = performance.now();
  let done = false, fontsReady = !(document.fonts && document.fonts.ready);

  function finish() {
    if (done) return;
    done = true;
    try { sessionStorage.setItem('orvx-seen', '1'); } catch (e) {}
    loader.classList.add(RM ? 'hidden' : 'iris');
    open();
    if (RM) return;
    const R = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 180, D = 950, s = performance.now();
    (function step(now) {
      const p = clamp((now - s) / D, 0, 1);
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      loader.style.setProperty('--iris', (e * R).toFixed(1) + 'px');
      if (p < 1) requestAnimationFrame(step); else loader.classList.add('hidden');
    })(s);
    setTimeout(() => loader.classList.add('hidden'), D + 600);
  }
  const tryFinish = () => { if (fontsReady && performance.now() - t0 >= MIN) finish(); };
  if (!fontsReady) document.fonts.ready.then(() => { fontsReady = true; tryFinish(); });
  setTimeout(tryFinish, MIN);
  setTimeout(finish, MAX);
})();

// ── SCROLL: progress bar + nav + back-to-top ──
(function() {
  const bar = document.getElementById('progress-bar');
  const btt = document.getElementById('back-to-top');
  let lastY = window.scrollY, ticking = false;

  function update() {
    ticking = false;
    const y = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (total > 0 ? clamp(y / total, 0, 1) : 0) + ')';
    navEl.classList.toggle('scrolled', y > 40);
    btt.classList.toggle('show', y > 400);
    if (!navLinksEl.classList.contains('open')) {
      if (y <= 320 || y < lastY - 6) navEl.classList.remove('nav-hidden');
      else if (y > lastY + 6) navEl.classList.add('nav-hidden');
    }
    if (Math.abs(y - lastY) > 6) lastY = y;
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

// ── NAV: highlight pill glides between links (desktop) ──
(function() {
  if (!FINE || !navLinksEl) return;
  const pill = document.createElement('span');
  pill.className = 'nav-pill';
  navLinksEl.prepend(pill);
  navLinksEl.classList.add('has-pill');
  navLinksEl.querySelectorAll(':scope > a:not(.btn), :scope > .nav-item > .nav-drop, :scope > .nav-item > a').forEach(a => {
    a.addEventListener('mouseenter', () => {
      if (window.innerWidth <= 1080) return;
      const r = a.getBoundingClientRect(), p = navLinksEl.getBoundingClientRect();
      const fresh = pill.style.opacity !== '1';
      if (fresh) pill.style.transition = 'opacity .25s ease';
      pill.style.width = r.width + 'px';
      pill.style.height = r.height + 'px';
      pill.style.transform = 'translate3d(' + (r.left - p.left) + 'px,' + (r.top - p.top) + 'px,0)';
      if (fresh) { pill.offsetWidth; pill.style.transition = ''; }
      pill.style.opacity = '1';
    });
  });
  navLinksEl.addEventListener('mouseleave', () => { pill.style.opacity = '0'; });
})();

// ── SKALEN SHOWCASE ──
// Real screens from the Skalen product design cycle inside the phone (Today → Pause
// moments → Focus mode). Plays only while on screen; tabs switch by hand; the scene
// leans toward the pointer. Reduced motion: no auto-play, tabs still work.
(function() {
  document.querySelectorAll('.sk-showcase').forEach(v => {
    const shots = Array.from(v.querySelectorAll('.sk-main .sk-screen img'));
    const tabs = Array.from(v.querySelectorAll('.sk-tab'));
    const DUR = 3800;
    v.dataset.screen = 0;
    let i = 0, timer = 0, seen = false, held = false;
    v.style.setProperty('--sk-dur', DUR + 'ms');
    function show(n) {
      n = (n + shots.length) % shots.length;
      if (n === i) return;
      const old = shots[i];
      old.classList.remove('is-on'); old.classList.add('is-out');
      setTimeout(() => old.classList.remove('is-out'), 1000);
      i = n;
      shots[i].classList.remove('is-out'); shots[i].classList.add('is-on');
      tabs.forEach((t, k) => { t.classList.toggle('is-on', k === i); t.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      v.dataset.screen = i;
    }
    function play() {
      clearTimeout(timer);
      const on = seen && !held && !document.hidden && !RM;
      v.classList.toggle('is-playing', on);
      // restart the progress bar on the active tab
      const t = tabs[i]; if (t) { t.classList.remove('is-on'); void t.offsetWidth; t.classList.add('is-on'); }
      if (on) timer = setTimeout(() => { show(i + 1); play(); }, DUR);
    }
    tabs.forEach((t, k) => t.addEventListener('click', () => { show(k); play(); }));
    v.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      if (!e.target.classList.contains('sk-tab')) return;
      show(i + (e.key === 'ArrowRight' ? 1 : -1)); tabs[i].focus(); play();
    });
    if (FINE) {
      v.addEventListener('pointerenter', () => { held = true; play(); });
      v.addEventListener('pointerleave', () => { held = false; play(); });
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) v.classList.add('is-in'); play(); }, { threshold: 0.35 }).observe(v);
    else { seen = true; v.classList.add('is-in'); play(); }
    document.addEventListener('visibilitychange', play);
    // the scene leans toward the pointer
    if (FINE && !RM) {
      v.addEventListener('pointermove', e => {
        const r = v.getBoundingClientRect();
        v.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        v.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
      v.addEventListener('pointerleave', () => { v.style.setProperty('--px', 0); v.style.setProperty('--py', 0); });
    }
  });
  // design-progress figures count up when they come into view
  const nums = document.querySelectorAll('.sk-proof b[data-count]');
  if (RM || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
    (function step(now) {
      const p = Math.min(1, (now - t0) / 1400), v = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * v) + (p === 1 ? suf : '');
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: 0.6 });
  nums.forEach(n => io.observe(n));
})();
