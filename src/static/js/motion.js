// ════════════════════════════════
//  MOTION ENGINE
// ════════════════════════════════
const RM   = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
const EASE_OUT = 'cubic-bezier(0.16,1,0.3,1)';
const EASE_IO  = 'cubic-bezier(0.65,0,0.35,1)';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const navEl = document.getElementById('nav');
const navLinksEl = document.getElementById('navLinks');

// ── SCROLL REVEALS + SPLIT HEADLINES ──
// Elements are hidden up front, then revealed (staggered in reading order) as they
// enter the viewport. Re-armed whenever a page is shown so every page gets an entrance.
const Motion = (() => {
  const SPLIT = '.page h1, .section-title h2, .cta-block h2, .why-us-layout h2';
  const UP    = '.section-label, .section-title > p, .page-hero .lede, .page-hero .hero-ctas, .work-split-label, .filter-tabs, .footer-brand, .footer-col, .footer-bottom';
  const CARD  = '.service-card, .build-item, .flow-step, .work-card, .process-step, .why-item, .lab-card, .stat-item, .seminar-card, .testi-card, .faq-item, .pricing-card, .blog-card, .affect-item, .deliverable, .service-detail-header, .contact-detail, .expect-item, .value-item, .team-card, .product-feature, .cta-block, .contact-form, .cal-placeholder, .challenge, .sector, .svc, .stage, .tl, .model, .box, .founder, .case-meta div, .tl-mini div';
  const FLAG  = '.sk-visual';
  const KEYS = {
    up:   [{ opacity: 0, transform: 'translate3d(0,26px,0)' }, { opacity: 1, transform: 'none' }],
    card: [{ opacity: 0, transform: 'translate3d(0,36px,0) scale(.975)' }, { opacity: 1, transform: 'none' }]
  };
  let started = false, io = null, ioFlag = null;

  function split(el) {
    if (el.__split) return;
    el.__split = true;
    el.setAttribute('data-split', '');
    if (!el.hasAttribute('aria-label')) {
      const t = el.cloneNode(true);
      t.querySelectorAll('br').forEach(b => b.replaceWith(' '));
      el.setAttribute('aria-label', t.textContent.replace(/\s+/g, ' ').trim());
    }
    let i = 0;
    const unit = () => {
      const w = document.createElement('span'), wi = document.createElement('span');
      w.className = 'w'; wi.className = 'wi'; wi.style.setProperty('--i', i++);
      w.appendChild(wi);
      return [w, wi];
    };
    Array.from(el.childNodes).forEach(node => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const [w, wi] = unit();
          wi.textContent = part;
          frag.appendChild(w);
        });
        el.replaceChild(frag, node);
      } else if (node.nodeType === 1 && node.tagName !== 'BR') {
        const [w, wi] = unit();
        el.replaceChild(w, node);
        wi.appendChild(node);
      }
    });
  }

  function reveal(el, delay) {
    const kind = el.__rv;
    el.classList.remove('rv');
    el.classList.add('is-in');
    if (kind === 'split') { el.style.setProperty('--d', (delay + (el.classList.contains('hero-title') ? 150 : 0)) + 'ms'); return; }
    if (kind === 'flag' || RM || !el.animate) return;
    el.animate(KEYS[kind], { duration: kind === 'card' ? 1000 : 900, delay, easing: EASE_OUT, fill: 'backwards' });
  }

  function onIntersect(entries) {
    entries
      .filter(e => e.isIntersecting)
      .sort((a, b) => (a.boundingClientRect.top - b.boundingClientRect.top) || (a.boundingClientRect.left - b.boundingClientRect.left))
      .forEach((e, i) => { (e.target.__rv === 'flag' ? ioFlag : io).unobserve(e.target); reveal(e.target, Math.min(i, 8) * 70); });
  }

  function arm(root) {
    [[SPLIT, 'split'], [UP, 'up'], [CARD, 'card'], [FLAG, 'flag']].forEach(([sel, kind]) => {
      root.querySelectorAll(sel).forEach(el => {
        if (kind === 'split') split(el);
        el.__rv = kind;
        el.classList.remove('is-in');
        if ((kind === 'up' || kind === 'card') && !RM) el.classList.add('rv');
        if (started) watch(el);
      });
    });
  }

  function watch(el) {
    if (!io) { reveal(el, 0); return; }
    (el.__rv === 'flag' ? ioFlag : io).observe(el);
  }

  function start() {
    if (started) return;
    started = true;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(onIntersect, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      ioFlag = new IntersectionObserver(onIntersect, { threshold: 0.45 });
    }
    document.querySelectorAll([SPLIT, UP, CARD, FLAG].join(',')).forEach(watch);
  }

  return { arm, start };
})();
Motion.arm(document);

// ── INTRO: logo assembles, then an iris opens onto the page ──
(function() {
  const loader = document.getElementById('loader');
  if (!loader) { document.body.classList.add('loaded'); Motion.start(); return; }
  const quick = RM || document.documentElement.classList.contains('quick');
  const MIN = quick ? 250 : 1100, MAX = quick ? 800 : 2600, t0 = performance.now();
  let done = false, fontsReady = !(document.fonts && document.fonts.ready);

  function finish() {
    if (done) return;
    done = true;
    try { sessionStorage.setItem('orvx-seen', '1'); } catch (e) {}
    document.body.classList.add('loaded');
    Motion.start();
    if (RM || !loader.animate) { loader.classList.add('hidden'); return; }
    loader.classList.add('iris');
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

// ── SCROLL: progress bar + nav + back-to-top + hero parallax ──
(function() {
  const bar = document.getElementById('progress-bar');
  const btt = document.getElementById('back-to-top');
  const hero = document.querySelector('.hero');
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
    if (hero && !RM) hero.style.setProperty('--sp', clamp(y / 760, 0, 1).toFixed(3));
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

// ── ROTATING HEADLINE WORD ──
(function() {
  const el = document.getElementById('rotor');
  if (!el) return;
  const words = (el.dataset.words || '').split(',').filter(Boolean);
  let idx = 0, cur = el.querySelector('.rotor-word');
  const fit = () => { el.style.width = cur.offsetWidth + 'px'; };
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener('resize', fit);
  if (RM || words.length < 2 || !cur.animate) return;

  function next() {
    if (document.hidden || !el.offsetParent) return;
    idx = (idx + 1) % words.length;
    const old = cur, nu = old.cloneNode(false);
    nu.textContent = words[idx];
    el.appendChild(nu);
    cur = nu;
    fit();
    // the old word clears the mask before the new one rises into it
    old.animate([{ transform: 'translate3d(0,0,0)', opacity: 1 }, { transform: 'translate3d(0,-130%,0)', opacity: 0 }], { duration: 460, easing: 'cubic-bezier(0.55,0,0.9,0.3)', fill: 'forwards' }).onfinish = () => old.remove();
    nu.animate([{ transform: 'translate3d(0,130%,0)', opacity: 0 }, { transform: 'translate3d(0,0,0)', opacity: 1 }], { duration: 820, delay: 260, easing: EASE_OUT, fill: 'backwards' });
  }
  setTimeout(() => setInterval(next, 2800), 2400);
})();

// ── AMBIENT ORBS ──
(function() {
  const bg = document.createElement('div');
  bg.className = 'orb-bg';
  bg.innerHTML = '<div class="orb orb-a"></div><div class="orb orb-b"></div><div class="orb orb-c"></div>';
  document.body.prepend(bg);
})();

// ── CURSOR SPOTLIGHT (eases toward the pointer, sleeps when it arrives) ──
(function() {
  if (!FINE || RM) return;
  const spot = document.createElement('div');
  spot.className = 'cursor-spot';
  document.body.appendChild(spot);
  let tx = window.innerWidth / 2, ty = window.innerHeight / 2, cx = tx, cy = ty, raf = 0;
  function anim() {
    cx += (tx - cx) * 0.09;
    cy += (ty - cy) * 0.09;
    spot.style.left = cx + 'px';
    spot.style.top  = cy + 'px';
    raf = (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.3) ? requestAnimationFrame(anim) : 0;
  }
  document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(anim); }, { passive: true });
})();

// ── CARD SPOTLIGHT: border light tracks the pointer ──
(function() {
  if (!FINE) return;
  const SPOT = '.build-item, .flow-step, .process-step, .why-item, .lab-card, .seminar-card, .testi-card, .team-card, .blog-card, .work-card, .service-card, .affect-item, .value-item, .pricing-card:not(.featured), .faq-item';
  document.querySelectorAll(SPOT).forEach(el => el.classList.add('spot'));
  document.addEventListener('pointermove', e => {
    const card = e.target.closest && e.target.closest('.spot');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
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
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { seen = es[0].isIntersecting; play(); }, { threshold: 0.35 }).observe(v);
    else { seen = true; play(); }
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

// ── HERO ORBITAL SYSTEM ──
// The Orvexa atom, alive: three tilted orbits in 3D, each carrying an electron with a
// light trail. Leans toward the pointer and sleeps whenever the hero is off screen.
(function() {
  const cv = document.getElementById('hero-orbit');
  if (!cv || !cv.getContext) return;
  const ctx = cv.getContext('2d'), hero = cv.closest('.hero');
  const TAU = Math.PI * 2, N = 108, TRAIL = 44, STEP = 0.027, FOC = 1100;
  const TILT = 1.18, CT = Math.cos(TILT), ST = Math.sin(TILT);
  const ORBITS = [
    { rot: Math.PI / 2,     speed:  0.46, phase: 0.4 },
    { rot: Math.PI / 6,     speed: -0.36, phase: 2.6 },
    { rot: Math.PI * 5 / 6, speed:  0.30, phase: 4.4 }
  ];
  let w = 0, h = 0, R = 0, cx = 0, cy = 0;
  let t = 0, last = 0, raf = 0, visible = false, introAt = -1;
  let tx = 0, ty = 0, px = 0, py = 0;
  let cax = 1, sax = 0, cay = 1, say = 0, spin = 0;
  const p = [0, 0, 0, 0], q = [0, 0, 0, 0];

  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = w < 720 ? w * 0.6 : Math.min(w * 0.4, h * 0.6, 460);
    cx = w / 2; cy = Math.min(h * 0.43, 390);
  }
  // point on orbit `o` at angle `a` → screen x, y, depth, perspective scale
  function proj(o, a, out) {
    const ca = Math.cos(a) * R, sa = Math.sin(a) * R;
    const y0 = sa * CT, z0 = sa * ST;
    const r = o.rot + spin, cr = Math.cos(r), sr = Math.sin(r);
    const x1 = ca * cr - y0 * sr, y1 = ca * sr + y0 * cr;
    const y2 = y1 * cax - z0 * sax, z2 = y1 * sax + z0 * cax;
    const x3 = x1 * cay + z2 * say, z3 = -x1 * say + z2 * cay;
    const f = FOC / (FOC - z3);
    out[0] = cx + x3 * f; out[1] = cy + y2 * f; out[2] = z3; out[3] = f;
  }
  function draw() {
    const intro = introAt < 0 ? 0 : clamp((t - introAt) / 2.4, 0, 1);
    const drawn = 1 - Math.pow(1 - intro, 3);
    const fade = clamp(intro * 3, 0, 1);
    spin = t * 0.045;
    const ax = 0.16 * Math.sin(t * 0.21) + py * 0.34, ay = 0.2 * Math.sin(t * 0.16 + 1.3) + px * 0.42;
    cax = Math.cos(ax); sax = Math.sin(ax); cay = Math.cos(ay); say = Math.sin(ay);
    ctx.clearRect(0, 0, w, h);
    if (!fade) return;
    ctx.lineCap = 'round';

    // nucleus
    const pulse = 1 + 0.08 * Math.sin(t * 1.4);
    let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.34 * pulse);
    g.addColorStop(0, 'rgba(139,92,246,' + (0.2 * fade).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(139,92,246,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.34 * pulse, 0, TAU); ctx.fill();

    for (const o of ORBITS) {
      const dir = o.speed < 0 ? -1 : 1, head = o.phase + t * o.speed;
      // orbit path: brighter toward the viewer; sweeps out behind the electron on intro
      ctx.lineWidth = 1.15;
      proj(o, 0, p);
      for (let k = 1; k <= N; k++) {
        const a = k / N * TAU;
        proj(o, a, q);
        let behind = ((head - a) * dir) % TAU; if (behind < 0) behind += TAU;
        if (behind <= drawn * TAU) {
          const depth = clamp(q[2] / R * 0.5 + 0.5, 0, 1);
          ctx.strokeStyle = 'rgba(176,148,255,' + ((0.1 + 0.36 * depth) * fade).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
        }
        p[0] = q[0]; p[1] = q[1];
      }
      // electron trail
      proj(o, head, p);
      const hx = p[0], hy = p[1], hf = p[3];
      for (let k = 1; k <= TRAIL; k++) {
        proj(o, head - dir * k * STEP, q);
        const life = 1 - k / TRAIL;
        ctx.strokeStyle = 'rgba(214,196,255,' + (Math.pow(life, 1.7) * 0.9 * fade).toFixed(3) + ')';
        ctx.lineWidth = (0.5 + 2.4 * life) * q[3];
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
        p[0] = q[0]; p[1] = q[1];
      }
      // electron: glow + hollow node, as in the mark
      g = ctx.createRadialGradient(hx, hy, 0, hx, hy, 24 * hf);
      g.addColorStop(0, 'rgba(192,132,252,' + (0.5 * fade).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(192,132,252,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(hx, hy, 24 * hf, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(hx, hy, 4.4 * hf, 0, TAU);
      ctx.fillStyle = 'rgba(10,10,24,' + fade.toFixed(3) + ')'; ctx.fill();
      ctx.lineWidth = 1.7 * hf; ctx.strokeStyle = 'rgba(242,238,255,' + (0.95 * fade).toFixed(3) + ')'; ctx.stroke();
    }
  }
  function frame(now) {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    t += dt;
    if (introAt < 0 && document.body.classList.contains('loaded')) introAt = t + 0.15;
    px += (tx - px) * 0.04; py += (ty - py) * 0.04;
    draw();
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && visible && !document.hidden && !RM) { last = performance.now(); raf = requestAnimationFrame(frame); } }

  size();
  window.addEventListener('resize', () => { size(); if (RM) draw(); });
  if (RM) {
    // static portrait of the system once the intro has cleared
    const still = () => { if (!document.body.classList.contains("loaded")) return setTimeout(still, 120); introAt = 0; t = 10; draw(); };
    still();
    return;
  }
  if (FINE) window.addEventListener('pointermove', e => { tx = e.clientX / window.innerWidth - 0.5; ty = e.clientY / window.innerHeight - 0.5; }, { passive: true });
  document.addEventListener('visibilitychange', wake);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) { size(); wake(); } }).observe(hero);
  } else { visible = true; wake(); }
})();
// ── 3D CARD TILT ──
(function() {
  if (window.matchMedia('(hover:none)').matches) return;
  document.querySelectorAll('.work-card, .service-card').forEach(card => {
    card.classList.add('tilt');
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  - 0.5) * 9;
      const y = ((e.clientY - r.top)  / r.height - 0.5) * -9;
      card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateZ(10px)`;
      card.style.boxShadow = `${-x * 2}px ${y * 2}px 40px rgba(108,59,255,0.22)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.boxShadow = '';
    });
  });
})();

// ── MAGNETIC PRIMARY BUTTONS ──
(function() {
  if (window.matchMedia('(hover:none)').matches) return;
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r  = btn.getBoundingClientRect();
      const mx = (e.clientX - r.left - r.width  / 2) * 0.22;
      const my = (e.clientY - r.top  - r.height / 2) * 0.22;
      btn.style.transform = `translate(${mx}px, ${my - 2}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
})();

// ── COUNTER ANIMATIONS ──
(function() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.metric span').forEach(span => {
        const raw = span.textContent.trim();
        const numStr = raw.replace(/[^\d.]/g, '');
        const num = parseFloat(numStr);
        if (!num) return;
        const prefix = raw.slice(0, raw.search(/[\d]/));
        const suffix = raw.slice(raw.search(/[\d]/) + numStr.length);
        const isFloat = raw.includes('.');
        const dur = 1500;
        const t0 = performance.now();
        (function tick(now) {
          const p = Math.min((now - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = eased * num;
          span.textContent = prefix + (isFloat ? val.toFixed(1) : Math.round(val).toLocaleString()) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
      io.unobserve(entry.target);
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('.work-card').forEach(el => io.observe(el));
})();
