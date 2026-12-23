// ── THE ION ── homepage only. One bead of the turning mark leaves its ring with the first scroll,
// becomes a small amethyst, circles its way down the page and settles around the mark in the footer.
// It is drawn on two canvases, one behind the content and one in front: it can pass behind or
// before pictures and panels, but always goes under text. Decorative: no input, nothing depends on it.
(function () {
  var root = document.body, hero = root.querySelector('.hx'), stage = hero && hero.querySelector('[data-orbit]');
  var pass = root.querySelector('.close-mark'), goal = root.querySelector('footer .brand-mark'), calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!stage || !pass || !goal) return;

  // the bead's place on its ring for one 10 s turn of the film: x, y, radius (1/10000 of the frame), visible
  var RIDE = '9255,3493,194,1 9405,3630,192,1 9497,3806,190,1 9534,4018,188,1 9521,4263,186,1 9461,4533,184,1 9358,4825,183,1 9215,5131,181,1 9037,5445,180,1 8825,5760,179,1 8583,6070,178,1 8314,6367,177,1 8020,6646,176,1 7705,6901,175,1 7370,7128,174,1 7019,7321,174,1 6653,7479,173,1 6277,7599,173,1 5892,7679,173,1 5502,7720,172,1 5108,7722,172,1 4713,7687,172,0 4320,7618,172,0 3931,7519,172,1 3547,7393,173,1 3171,7246,173,1 2805,7083,173,1 2450,6908,174,1 2109,6726,175,1 1784,6544,176,0 1478,6364,177,1 1195,6191,178,1 938,6028,179,1 712,5877,181,1 520,5740,182,1 368,5618,184,1 260,5510,186,1 202,5414,188,1 199,5329,190,1 254,5252,192,1 371,5179,194,1 553,5107,196,1 801,5033,198,1 1115,4952,200,1 1493,4861,202,1 1931,4759,204,1 2423,4644,205,1 2961,4516,206,1 3536,4376,207,1 4137,4227,207,1 4751,4073,208,1 5367,3919,207,1 5970,3770,207,1 6550,3633,206,1 7096,3515,205,1 7597,3422,203,1 8047,3359,202,1 8441,3332,200,1 8774,3344,198,1 9045,3398,196,1'
    .split(' ').map(function (p) { return p.split(',').map(Number); });
  var TAU = Math.PI * 2, W = 0, H = 0, D = 1, stops = [], solid = [], words = [], dim = 1, foot = 1e9, cream = null, phones = [], dock = null;
  var layers = null, sheet = null, raf = 0, last = 0, clock = 0, seen = 0, free = 0, front = true, touching = false, met = -1;
  var px = 0, py = 0, vx = 0, vy = 0, fresh = true, trail = [];
  var mix = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

  function box(el) { var r = el.getBoundingClientRect(), y = window.scrollY; return { l: r.left, t: r.top + y, r: r.right, b: r.bottom + y, w: r.width, h: r.height }; }
  // closed rows and answers keep a box although nothing shows: they do not count
  function shows(e) { var d = e.closest('details:not([open])'), q = e.closest('.faq-a'); return e.offsetWidth && !(d && !e.closest('summary')) && !(q && q.clientHeight < 8); }
  function all(sel) { return Array.prototype.filter.call(root.querySelectorAll(sel), shows).map(box); }

  // ── ROUTE ── landmarks on the page, each with the size of the loop flown around it
  function measure() {
    if (!layers) return;
    W = document.documentElement.clientWidth; H = window.innerHeight; D = Math.min(2, window.devicePixelRatio || 1);
    layers.forEach(function (l) { l.c.width = Math.round(W * D); l.c.height = Math.round(H * D); l.dirty = null; });
    var wide = W >= 900, o = box(stage), list = [];
    var stop = function (x, y, r, flat, turn) { list.push({ x: x, y: y, r: r, k: flat || 0.55, a: turn || 0 }); };
    var one = function (sel) { return all(sel)[0]; };
    var shot = one('.lead .lead-shot'), more = all('.more'), panel = one('.cap-list'), duo = one('.pilot .duo'), sect = one('.sectors');
    var trio = one('.trio-stage'), steps = one('.steps'), terms = one('.terms h2'), reads = all('.reads-grid .blog-card-img'), ask = one('.ask .faq-list'), mid = box(pass), end = box(goal);
    cream = one('.skalen');
    stop((o.l + o.r) / 2, (o.t + o.b) / 2, o.w * 0.4, 0.5, -0.25);
    if (wide) {
      if (shot) { stop(shot.l, shot.t + shot.h * 0.42, W * 0.07, 0.8, 0.4); stop(shot.r - W * 0.2, shot.b, W * 0.09, 0.5, -0.3); }
      if (more[0]) stop(W * 0.56, more[0].t + more[0].h / 2, W * 0.06, 0.5, 0.2);
      if (panel) { stop(panel.l + panel.w * 0.41, panel.t + panel.h * 0.26, W * 0.055, 0.9, 0.5); stop(panel.r - W * 0.03, panel.b, W * 0.075, 0.6, -0.3); }
      if (duo) stop(duo.l + W * 0.15, duo.b - H * 0.08, W * 0.075, 0.5, 0.35);
      if (sect) stop(sect.r - W * 0.12, sect.t, W * 0.05, 0.6, -0.4);
    } else {
      if (shot) { stop(shot.r - W * 0.16, shot.t, W * 0.13, 0.6, 0.3); stop(shot.l + W * 0.16, shot.b, W * 0.13, 0.6, -0.3); }
      more.forEach(function (m, i) { stop(W * (i % 2 ? 0.3 : 0.72), m.t, W * 0.1, 0.5, 0.2); });
      if (panel) { stop(panel.r + 4, panel.t, W * 0.05, 1.4, 0.2); stop(panel.r + 4, panel.b, W * 0.05, 1.4, -0.2); }
      if (duo) stop(W * 0.8, duo.t + duo.h * 0.5, W * 0.1, 0.7, 0.3);
      if (sect) stop(W * 0.78, sect.t + sect.h * 0.5, W * 0.1, 0.7, -0.3);
    }
    if (trio) stop((trio.l + trio.r) / 2, trio.t + trio.h / 2, Math.min(trio.h * 0.56, W * 0.42), 0.34, -0.28);
    if (trio && cream) stop(cream.r - W * 0.075, cream.b - H * 0.04, W * 0.035, 0.7, 0.3);   // leaves along the edge, clear of the captions
    if (steps) { stop(W * (wide ? 0.86 : 0.82), steps.t + steps.h * 0.12, W * 0.06, 0.7, 0.3); stop(W * (wide ? 0.6 : 0.7), steps.t + steps.h * 0.5, W * 0.09, 0.4, -0.2); stop(W * (wide ? 0.3 : 0.82), steps.b, W * 0.06, 0.7, 0.3); }
    if (terms) stop(W * 0.82, terms.t + terms.h * 0.4, W * 0.06, 0.8, -0.4);
    if (reads[1]) {
      if (reads[1].t < reads[0].b) { stop((reads[0].r + reads[1].l) / 2, reads[0].t + reads[0].h * 0.55, W * 0.055, 0.9, 0.3); stop((reads[1].r + reads[2].l) / 2, reads[2].b, W * 0.06, 0.8, -0.3); }
      else reads.forEach(function (r, i) { stop(i % 2 ? r.l + W * 0.14 : r.r - W * 0.14, r.b, W * 0.12, 0.6, 0.3); });
    }
    if (ask) stop(wide ? ask.l - W * 0.2 : W * 0.8, ask.t + ask.h * 0.55, W * (wide ? 0.07 : 0.1), 0.7, 0.4);
    stop((mid.l + mid.r) / 2, (mid.t + mid.b) / 2, mid.w * 1.12, 0.42, -0.5); list[list.length - 1].el = pass;
    stop((end.l + end.r) / 2, (end.t + end.b) / 2, Math.max(30, end.w * 1.05), 0.42, -0.5); list[list.length - 1].el = goal;
    // the scroll position at which each landmark is reached
    var top = -1, full = document.documentElement.scrollHeight, max = full - H;
    if (end.b < max + 90) stop(W - 48, full - 96, 26, 0.45, -0.5);   // tall phone footer: stay with the reader to the last line
    dock = list[list.length - 1];
    list.forEach(function (s, i) { s.s = i ? i === list.length - 1 ? Math.max(top + 1, max) : Math.max(top + 1, Math.min(max - 1, s.y - H * 0.52)) : 0; top = s.s; });
    stops = list; foot = box(root.querySelector('footer')).t - 40;
    solid = all('.lead-shot img,.reads-grid .blog-card-img').concat(all('.cap.is-on .cap-panel').map(function (b) { b.text = true; return b; }));   // a panel with text is only ever passed behind
    phones = Array.prototype.filter.call(root.querySelectorAll('.trio-phone'), function (p) { return p.offsetWidth; });
    words = all('main h2,main h3,main p,main dd,main dt,.cap-row,.sectors li a,.faq-q,main .hx-link,main .hx-btn,main .hx-jump,.trio-tabs,footer p,.footer-col a');
    if (seen) wake();
  }

  function route(s, a) {
    var i = 0; while (i < stops.length - 2 && s > stops[i + 1].s) i++;
    var p = stops[i], q = stops[i + 1], u = clamp((s - p.s) / (q.s - p.s), 0, 1), e = ease(u);
    var leg = i === stops.length - 2 ? 1 - e : 1;
    var r = mix(p.r, q.r, e) + Math.sin(Math.PI * u) * Math.min(W * 0.045, 60) * leg, k = mix(p.k, q.k, e), t = mix(p.a, q.a, e);
    var x = Math.cos(a) * r, y = Math.sin(a) * r * k;
    return { x: mix(p.x, q.x, e) + x * Math.cos(t) - y * Math.sin(t), y: mix(p.y, q.y, mix(u, e, 0.6)) + x * Math.sin(t) + y * Math.cos(t), z: Math.sin(a), done: i === stops.length - 2 ? u : 0 };
  }

  // the bead as filmed, put through the same tilt, scale and turn as the film itself
  function ride(film) {
    var n = RIDE.length, f = (film.currentTime / (film.duration || 10) * n) % n, a = RIDE[f | 0], b = RIDE[((f | 0) + 1) % n], t = f % 1;
    var css = stage.style, v = function (k, d) { var x = parseFloat(css.getPropertyValue(k)); return isNaN(x) ? d : x; };
    var w = stage.offsetWidth, h = stage.offsetHeight, rad = Math.PI / 180, o = stage.getBoundingClientRect();
    var x = (mix(a[0], b[0], t) / 1e4 - 0.5) * w, y = (mix(a[1], b[1], t) / 1e4 - 0.5) * h, c, s, z;
    c = Math.cos(v('--rz', 0) * rad); s = Math.sin(v('--rz', 0) * rad); z = x * c - y * s; y = x * s + y * c; x = z;
    c = Math.cos(v('--ry', 0) * rad); s = Math.sin(v('--ry', 0) * rad); z = -x * s; x = x * c;
    c = Math.cos(v('--rx', 0) * rad); s = Math.sin(v('--rx', 0) * rad); var y2 = y * c - z * s; z = y * s + z * c; y = y2;
    var k = v('--os', 1), g = 1100 / (1100 - z);
    return { x: o.left + w / 2 + (x * k + v('--ox', 0)) * g, y: o.top + h / 2 + (y * k + v('--oy', 0)) * g, r: mix(a[2], b[2], t) / 1e4 * w * k * g, on: (t < 0.5 ? a : b)[3] };
  }

  function touches(x, y, r, b) { return x + r > b.l && x - r < b.r && y + r > b.t && y - r < b.b; }

  function frame(now) {
    raf = 0;
    var film = stage.classList.contains('is-film') && stage.querySelector('video') || { currentTime: 0 };   // the still is the film's first frame
    if (!layers || document.hidden || calm.matches) return wipe();
    var dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    var held = root.classList.contains('is-held'), s = window.scrollY;
    if (!held) clock += dt;
    seen = Math.min(1, seen + dt * 2.5);

    var bead = ride(film), out = held ? 0 : ease(s / (H * 0.42));
    free += (out - free) * Math.min(1, dt * 9); if (Math.abs(out - free) < 0.0015) free = out;
    // the two marks slide in when they appear: circle them where they are, not where they were measured
    stops.forEach(function (p) { if (p.el && Math.abs(p.s - s) < H) { var b = box(p.el); p.x = (b.l + b.r) / 2; p.y = (b.t + b.b) / 2; } });
    var to = route(s, clock * 0.62 + s / (H * 0.82) * TAU);
    to.y -= s;
    if (fresh) { px = to.x; py = to.y; vx = vy = 0; fresh = false; }
    for (var i = 0; i < 2; i++) { var h = dt / 2; vx += ((to.x - px) * 85 - vx * 15) * h; vy += ((to.y - py) * 85 - vy * 15) * h; px += vx * h; py += vy * h; }
    var x = mix(bead.x, px, free), y = mix(bead.y, py, free);
    var size = mix(bead.r, (W < 900 ? 15 : 23) * (1 + to.z * 0.2) * mix(1, 0.42, ease((to.done - 0.6) / 0.4)), free);

    // front or behind is decided on approach and kept until the object is cleared, so it never pops through
    var dy = y + s, inCream = cream && dy > cream.t - size && dy < cream.b + size, hit = false, text = false;
    if (inCream) phones.forEach(function (p) { var r = p.getBoundingClientRect(); if (touches(x, y, size, { l: r.left, r: r.right, t: r.top, b: r.bottom })) hit = true; });
    else for (i = 0; i < solid.length; i++) if (touches(x, dy, size, solid[i])) { hit = true; text = solid[i].text; break; }
    if (free < 0.02) front = true; else if (text) front = false; else if (!hit || !touching) front = to.z > 0;
    touching = hit;
    // under words it fades back, so they stay easy to read
    var read = free > 0.5 && to.done < 0.9 && !(inCream && hit && front) && words.some(function (w) { return touches(x, dy, size * 1.2, w); });
    dim += ((read ? 0.34 : 1) - dim) * Math.min(1, dt * 8);
    var inHero = dy < hero.offsetHeight && free < 0.98;
    var before = inHero || inCream || (hit && front) || dy > foot, hidden = inCream && !front;

    trail.push({ x: x, y: dy, t: clock, f: before, h: hidden, c: inCream, o: free, d: dim });
    while (trail.length && (clock - trail[0].t > 1.5 || trail.length > 200)) trail.shift();
    draw(x, y, size, before, hidden, s, bead.on || free > 0.05 ? 1 : 0, to.done);
    wake();
  }

  function wipe() { if (layers) layers.forEach(function (l) { l.x.setTransform(1, 0, 0, 1, 0, 0); l.x.clearRect(0, 0, l.c.width, l.c.height); l.dirty = null; }); trail = []; fresh = true; }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }

  function draw(x, y, size, before, hidden, s, on, done) {
    layers.forEach(function (l) {
      var c = l.x, d = l.dirty; c.setTransform(D, 0, 0, D, 0, 0);
      if (d) c.clearRect(d[0], d[1], d[2] - d[0], d[3] - d[1]);
      l.dirty = [1e5, 1e5, -1e5, -1e5];
    });
    var mark = function (l, ax, ay, r) { var d = l.dirty; d[0] = Math.min(d[0], ax - r); d[1] = Math.min(d[1], ay - r); d[2] = Math.max(d[2], ax + r); d[3] = Math.max(d[3], ay + r); };
    var clipped = trail.some(function (p) { return p.h; }) || hidden;
    if (clipped) {   // passing behind the phones on the cream section: keep their silhouettes clear
      var f = layers[1].x; f.save(); f.beginPath(); f.rect(0, 0, W, H);
      phones.forEach(function (p) { if (getComputedStyle(p).visibility === 'hidden') return; var r = p.getBoundingClientRect(), q = r.width * 0.13; f.roundRect ? f.roundRect(r.left, r.top, r.width, r.height, q) : f.rect(r.left, r.top, r.width, r.height); });
      f.clip('evenodd');
    }
    // the wire it leaves behind, fixed to the page
    for (var i = 1; i < trail.length; i++) {
      var a = trail[i - 1], b = trail[i], n = trail[i + 1] || b, age = 1 - (clock - b.t) / 1.5, l = layers[b.f ? 1 : 0], c = l.x;
      if (age <= 0 || b.o < 0.04) continue;
      var ay = a.y - s, by = b.y - s; if (by < -200 || by > H + 200) continue;
      c.globalAlpha = age * age * 0.85 * mix(0.45, 1, (b.d - 0.34) / 0.66) * Math.min(1, b.o * 2) * seen; c.strokeStyle = b.c ? '#7132F5' : '#B197FF'; c.lineWidth = 0.5 + 2 * age; c.lineCap = 'round';
      // from midpoint to midpoint, bending at the sample: a fast flick still leaves a curve
      var nx = (b.x + n.x) / 2, ny = (by + n.y - s) / 2;
      c.beginPath(); c.moveTo((a.x + b.x) / 2, (ay + by) / 2); c.quadraticCurveTo(b.x, by, nx, ny); c.stroke();
      mark(l, a.x, ay, 4); mark(l, b.x, by, 4); mark(l, nx, ny, 4);
    }
    // arrival: one ring opens around the mark
    if (done > 0.985 && met < 0) met = clock; else if (done < 0.7) met = -1;
    var m = met < 0 ? 1 : (clock - met) / 1.3;
    if (m < 1) {
      var gx = dock.x, gy = dock.y - s, R = dock.r * mix(0.6, 2.2, 1 - Math.pow(1 - m, 3)), fr = layers[1].x;
      fr.globalAlpha = (1 - m) * 0.8; fr.strokeStyle = '#B197FF'; fr.lineWidth = 2 * (1 - m) + 0.3; fr.beginPath(); fr.arc(gx, gy, R, 0, TAU); fr.stroke(); mark(layers[1], gx, gy, R + 4);
    }
    var L = layers[before ? 1 : 0], k = L.x, gem = ease((free - 0.08) / 0.5), turn = clock * 1.1;
    var ring = function (from) {   // its own small orbit, with one electron
      if (gem < 0.05) return;
      var rx = size * mix(1, 1.72, gem), ry = rx * 0.34, tilt = -0.5 + Math.sin(clock * 0.5) * 0.35;
      k.globalAlpha = 0.8 * gem * seen * dim; k.strokeStyle = inCreamNow ? '#5419CC' : '#CFC4F2'; k.lineWidth = Math.max(1, size * 0.055);
      k.beginPath(); k.ellipse(x, y, rx, ry, tilt, from, from + Math.PI); k.stroke();
      var e = (turn * 2.6) % TAU, back = e > Math.PI;
      if (back === (from > 0)) { var ex = Math.cos(e) * rx, ey = Math.sin(e) * ry; k.globalAlpha = gem * seen * dim; k.fillStyle = inCreamNow ? '#272040' : '#fff'; k.beginPath(); k.arc(x + ex * Math.cos(tilt) - ey * Math.sin(tilt), y + ex * Math.sin(tilt) + ey * Math.cos(tilt), Math.max(1.6, size * 0.12), 0, TAU); k.fill(); }
    };
    var inCreamNow = trail.length && trail[trail.length - 1].c;
    if (on && sheet) {
      ring(Math.PI);
      if (gem < 1) { var n = Math.floor(clock * 2) % 20; k.globalAlpha = seen; k.drawImage(sheet, n % 10 * 64, 768 + (n / 10 | 0) * 64, 64, 64, x - size * 1.06, y - size * 1.06, size * 2.12, size * 2.12); }
      if (gem > 0) { var j = Math.floor(clock * 9) % 48; k.globalAlpha = gem * seen * dim; k.drawImage(sheet, j % 8 * 128, (j / 8 | 0) * 128, 128, 128, x - size, y - size, size * 2, size * 2); }
      ring(0);
      mark(L, x, y, size * 2 + 4);
    }
    if (clipped) layers[1].x.restore();
    layers.forEach(function (l) { l.x.globalAlpha = 1; });
  }

  // starts with the film, or when the reader has left the hero before the film was ready.
  // With data saving on there is no film and no ion: the bead stays in the still picture.
  var net = navigator.connection || {}, loading = false;
  function start() {
    var left = window.scrollY > hero.offsetHeight * 0.8 && !net.saveData && !/2g/.test(net.effectiveType || '');
    if (loading || calm.matches || !(left || stage.classList.contains('is-film'))) return;
    loading = true; window.removeEventListener('scroll', start);
    var img = new Image();
    img.onload = function () {
      sheet = img;
      layers = ['ion ion-back', 'ion ion-front'].map(function (n) {
        var c = document.createElement('canvas'); c.className = n; c.setAttribute('aria-hidden', 'true'); root.appendChild(c);
        return { c: c, x: c.getContext('2d'), dirty: null };
      });
      root.classList.add('has-ion');
      measure(); wake();
      if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.getElementById('main'));
      window.addEventListener('resize', measure);
      document.addEventListener('visibilitychange', function () { last = performance.now(); wake(); });
      calm.addEventListener('change', wake);
    };
    img.src = stage.dataset.ion;
  }
  new MutationObserver(function () { start(); if (layers) wake(); }).observe(stage, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('scroll', start, { passive: true });
  start();
})();
