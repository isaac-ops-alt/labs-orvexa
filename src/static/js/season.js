/* =========================================================
   Seasonal layer — "digital snow" + festive logo cap.
   Runs only between 1 Dec and 6 Jan (no need to remove it after
   the holidays). Force it for testing with ?season=1 or off with ?season=0.
   Visitors can switch the snow off; the choice is remembered.
   ========================================================= */
(function season() {
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  var inWindow = (m === 11) || (m === 0 && d <= 6);
  var q = /[?&]season=(0|1)/.exec(location.search);
  if (q) inWindow = q[1] === '1';
  if (!inWindow) return;

  var root = document.documentElement;
  root.classList.add('is-festive');
  var fr = (root.lang || '').toLowerCase().indexOf('fr') === 0;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- festive cap on the header logo ---- */
  var CAP = '<svg viewBox="0 0 44 34" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="oxCap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF6B7A"/><stop offset=".55" stop-color="#E5334B"/><stop offset="1" stop-color="#A3122E"/></linearGradient>' +
    '<linearGradient id="oxFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCD5F5"/></linearGradient></defs>' +
    '<path d="M5 25 C8 12 18 4 30 5 C35 5.6 39 9 40 14 C36 11 31 11 28 14 C33 17 34 22 33 26 Z" fill="url(#oxCap)"/>' +
    '<path d="M28 14 C31 11 36 11 40 14" fill="none" stroke="#7A0C22" stroke-opacity=".35" stroke-width="1.2"/>' +
    '<rect x="2.5" y="23" width="33" height="8" rx="4" fill="url(#oxFur)"/>' +
    '<circle cx="40.2" cy="15" r="3.6" fill="url(#oxFur)"/></svg>';
  function addCap() {
    var brands = document.querySelectorAll('#nav .brand, header .brand');
    for (var i = 0; i < brands.length; i++) {
      var b = brands[i];
      if (b.querySelector('.brand-cap') || b.classList.contains('brand--intro') || b.classList.contains('brand--footer')) continue;
      var mark = b.querySelector('.brand-mark');
      if (!mark) continue;
      var s = document.createElement('span');
      s.className = 'brand-cap';
      s.setAttribute('aria-hidden', 'true');
      s.innerHTML = CAP;
      b.insertBefore(s, mark);
    }
  }

  /* ---- snow toggle ---- */
  var KEY = 'ox-snow';
  function pref() { try { return localStorage.getItem(KEY) !== 'off'; } catch (e) { return true; } }
  function setPref(on) { try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) { /* ignore */ } }

  var canvas, ctx, flakes = [], W = 0, H = 0, dpr = 1, raf = 0, running = false, last = 0;
  var mouse = { x: -9999, y: -9999 }, lastScroll = window.scrollY || 0;

  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.round(Math.min(W < 700 ? 48 : 120, (W * H) / 13000));
    while (flakes.length < target) flakes.push(make(true));
    if (flakes.length > target) flakes.length = target;
  }
  function make(anywhere) {
    var crystal = Math.random() < 0.09;
    var z = 0.35 + Math.random() * 0.65;           // depth: 1 = close
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : -12,
      z: z,
      r: crystal ? 3.2 + z * 3.6 : 0.6 + z * 1.7,
      vy: 10 + z * 30,
      sway: 6 + Math.random() * 18,
      ph: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.6,
      a: 0.25 + z * 0.55,
      crystal: crystal,
      ox: 0, oy: 0
    };
  }
  function drawCrystal(f) {
    ctx.save();
    ctx.translate(f.x + f.ox, f.y + f.oy);
    ctx.rotate(f.rot);
    ctx.strokeStyle = 'rgba(205,190,255,' + f.a + ')';
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (var k = 0; k < 6; k++) {
      var t = k * Math.PI / 3, c = Math.cos(t), s = Math.sin(t), R = f.r;
      ctx.moveTo(0, 0); ctx.lineTo(c * R, s * R);
      var bx = c * R * 0.55, by = s * R * 0.55, br = R * 0.32;
      ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(t + 0.7) * br, by + Math.sin(t + 0.7) * br);
      ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(t - 0.7) * br, by + Math.sin(t - 0.7) * br);
    }
    ctx.stroke();
    ctx.restore();
  }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    var dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    var sy = window.scrollY || 0, ds = sy - lastScroll; lastScroll = sy;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.ph += dt * (0.6 + f.z * 0.5);
      f.y += f.vy * dt - ds * f.z * 0.25;           // a touch of scroll parallax
      f.x += Math.sin(f.ph) * f.sway * dt;
      f.rot += f.vr * dt;
      // flakes part around the cursor
      var dx = f.x - mouse.x, dy = f.y - mouse.y, dist2 = dx * dx + dy * dy, R = 110;
      if (dist2 < R * R) {
        var dist = Math.sqrt(dist2) || 1, push = (1 - dist / R) * 26 * f.z;
        f.ox += (dx / dist * push - f.ox) * 0.15; f.oy += (dy / dist * push - f.oy) * 0.15;
      } else { f.ox *= 0.92; f.oy *= 0.92; }
      if (f.y > H + 14) { flakes[i] = make(false); continue; }
      if (f.y < -20) f.y = H + 10;
      if (f.x < -20) f.x = W + 10; else if (f.x > W + 20) f.x = -10;
      // fade near the bottom so the snow never piles over content
      var fade = f.y > H * 0.82 ? Math.max(0, 1 - (f.y - H * 0.82) / (H * 0.18)) : 1;
      if (f.crystal) { var a0 = f.a; f.a = a0 * fade; drawCrystal(f); f.a = a0; continue; }
      ctx.beginPath();
      ctx.fillStyle = 'rgba(242,238,255,' + (f.a * fade).toFixed(3) + ')';
      ctx.arc(f.x + f.ox, f.y + f.oy, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  function start() {
    if (running || reduced) return;
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.className = 'season-snow';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
      ctx = canvas.getContext('2d');
      window.addEventListener('resize', function () { if (running) size(); }, { passive: true });
      window.addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
      document.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });
    }
    size();
    running = true; last = performance.now(); lastScroll = window.scrollY || 0;
    canvas.classList.add('on');
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false; cancelAnimationFrame(raf);
    if (canvas) canvas.classList.remove('on');
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { cancelAnimationFrame(raf); }
    else if (running) { last = performance.now(); raf = requestAnimationFrame(frame); }
  });

  function addToggle() {
    if (reduced) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'season-toggle';
    var label = function (on) {
      return (fr ? (on ? 'Neige activée' : 'Neige désactivée') : (on ? 'Snow on' : 'Snow off'));
    };
    var paint = function (on) {
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', fr ? 'Activer ou désactiver la neige' : 'Turn snow on or off');
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 2l-2.5 2.5M12 2l2.5 2.5M12 22l-2.5-2.5M12 22l2.5-2.5"/></svg><span>' + label(on) + '</span>';
    };
    var on = pref();
    paint(on);
    b.addEventListener('click', function () {
      on = !on; setPref(on); paint(on);
      if (on) start(); else stop();
    });
    document.body.appendChild(b);
    if (on) start();
  }

  function init() { addCap(); addToggle(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
