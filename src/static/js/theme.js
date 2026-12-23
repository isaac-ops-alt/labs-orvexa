// Site-wide motion: the orbit film and entrances, plus the homepage service examples and Skalen screens.
// Everything reads correctly without this file.
(function () {
  'use strict';
  var root = document.querySelector('.v2');
  if (!root) return;
  var clamp = function (v) { return Math.min(1, Math.max(0, v)); };

  // ── MOTION ── on unless the visitor asked for less of it, here or in their system settings
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var held = false, watchers = [];
  function lively() { return !calm.matches && !held && !document.hidden; }
  function changed() { root.classList.toggle('is-held', held); watchers.forEach(function (f) { f(); }); }
  document.addEventListener('visibilitychange', changed);
  calm.addEventListener('change', changed);

  // ── ORBIT ── a seamless loop that keeps turning, speeds up with the scroll and leans to the pointer
  (function () {
    var hero = root.querySelector('.hx,.ph'), stage = root.querySelector('[data-orbit]');
    var marker = root.querySelector('[data-marker]'), work = document.getElementById('selected-work');   // inner pages: the hero's own height
    var hold = root.querySelector('[data-hold]');
    if (!hero || !stage || !('IntersectionObserver' in window)) return;
    var wide = window.matchMedia('(min-width:900px)');
    var net = navigator.connection || {};
    var saver = net.saveData || /2g/.test(net.effectiveType || '');
    var film = null, near = false, loaded = document.readyState === 'complete', raf = 0, ready = false;
    var dist = 1, run = 0, p = 0, last = window.scrollY, rush = 0, tx = 0, ty = 0, x = 0, y = 0;

    function measure() {
      dist = Math.max(1, work ? work.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(work).scrollMarginTop) : hero.offsetHeight * 0.8);
      run = marker ? marker.offsetLeft : 0;
      wake();
    }
    function wake() { if (!raf) raf = requestAnimationFrame(frame); }
    function frame() {
      raf = 0;
      var now = window.scrollY, goal = clamp(now / dist);
      if (!lively()) { p = goal; rush = x = y = 0; }
      p += (goal - p) * 0.16; if (Math.abs(goal - p) < 0.0005) p = goal;
      rush += (Math.min(1, Math.abs(now - last) / 40) - rush) * 0.09; last = now;
      x += (tx - x) * 0.07; y += (ty - y) * 0.07;
      var e = 1 - Math.pow(1 - p, 1.3), s = stage.style;
      if (marker) marker.style.transform = wide.matches && !calm.matches ? 'translate3d(' + (-run * e).toFixed(1) + 'px,0,0) scaleX(' + (1 - 0.726 * e).toFixed(3) + ')' : '';
      s.setProperty('--os', (1 - 0.13 * p).toFixed(4));
      s.setProperty('--oy', (55 * Math.sin(Math.PI * p) + y * 12).toFixed(1) + 'px');
      s.setProperty('--ox', (-30 * p + x * 16).toFixed(1) + 'px');
      s.setProperty('--rx', (-y * 7).toFixed(2) + 'deg');
      s.setProperty('--ry', (x * 9).toFixed(2) + 'deg');
      s.setProperty('--rz', (p * 14).toFixed(2) + 'deg');
      if (film) film.playbackRate = 1 + Math.round(rush * 25) / 10;
      if (near && lively() && (p !== goal || rush > 0.01 || Math.abs(tx - x) + Math.abs(ty - y) > 0.004)) wake();
    }
    function sync() {
      if (near && loaded && !calm.matches && !saver && !film) load();
      if (film) { if (near && ready && lively()) { var q = film.play(); if (q) q.catch(function () {}); } else film.pause(); }
      if (hold) hold.hidden = !film;
      wake();
    }
    function load() {
      film = document.createElement('video');
      film.muted = film.loop = film.playsInline = true; film.preload = 'auto'; film.tabIndex = -1;
      film.disablePictureInPicture = true;
      ['muted', 'loop', 'playsinline'].forEach(function (a) { film.setAttribute(a, ''); });
      film.addEventListener('playing', function () { stage.classList.add('is-film'); }, { once: true });
      film.addEventListener('error', function () { stage.classList.remove('is-film'); saver = true; film.remove(); film = null; sync(); });
      film.src = wide.matches ? stage.dataset.video : stage.dataset.videoSmall;
      stage.appendChild(film);
    }
    if (hold) hold.addEventListener('click', function () {
      held = !held;
      hold.setAttribute('aria-pressed', held ? 'true' : 'false');
      changed();
    });
    hero.addEventListener('pointermove', function (ev) {
      if (ev.pointerType !== 'mouse') return;
      tx = ev.clientX / window.innerWidth * 2 - 1; ty = ev.clientY / window.innerHeight * 2 - 1; wake();
    });
    hero.addEventListener('pointerleave', function () { tx = ty = 0; wake(); });
    new IntersectionObserver(function (es) { near = es[es.length - 1].isIntersecting; sync(); }).observe(hero);
    window.addEventListener('scroll', function () { if (near) wake(); }, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('pageshow', measure);
    if (!loaded) window.addEventListener('load', function () { loaded = true; measure(); sync(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    watchers.push(sync);
    measure();
    // the film takes over from the still only when the opening turn has finished: same angle, no jump
    var intro = stage.getAnimations ? stage.getAnimations()[0] : null, go = function () { ready = true; sync(); };
    if (intro) intro.finished.then(go, go); else go();
  })();

  // ── ENTRANCES ── hidden only once this runs, so nothing can stay invisible without it
  (function () {
    if (calm.matches || !('IntersectionObserver' in window)) return;
    var set = [];
    function add(sel, kind, step) {
      root.querySelectorAll(sel).forEach(function (el) {
        if (el.classList.contains('mo') || el.parentElement.closest('.mo') || el.getBoundingClientRect().bottom < 0) return;   // already handled, or scrolled past
        var li = el.closest('.cap') || el, i = step ? Array.prototype.indexOf.call(li.parentElement.children, li) : 0;
        el.classList.add('mo', 'mo-' + kind);
        el.style.setProperty('--d', Math.round(Math.min(i, 6) * (step || 0) * (window.innerWidth < 900 ? 0.25 : 1)) + 'ms');
        set.push(el);
      });
    }
    add('.lead-copy>*', 'up', 90);
        add('.more:not([open])', 'line', 80);
    add('main h2:not(.sk-word):not(#work-lead):not([data-fill])', 'title');
    add('.kick,.sub,.pilot .hx-link,.all,.links,.reads-top .hx-link,.close .hx-ctas', 'up');
    add('.cap-h', 'row', 70);
    add('.steps3 li,.sectors li,.steps li,.terms dl div', 'line', 90);
    add('.sk-word', 'side');
    add('.sk-status,.sk-ask,.sk-p,.skalen .hx-link', 'up', 60);
    add('.trio', 'fan');
    // inner pages
    add('.lead-shot', 'wipe');
    add('.sec .kick,.ticks,.note,.fine,.sec .split p:not(.kick):not(.sub),.sec .hx-link,.founder,.contact-form:not(.form-success),.cal,.box.accent', 'up');
    add('.rows li', 'line', 60);
    add('.box:not(.accent):not(.mo),.svc,.challenge,.value-item,.lab-card,.model,.expect-item,.tl,.case-meta div', 'line', 70);
    add('.work-card', 'card', 90);
    add('.reads-grid .blog-card', 'card', 130);
    add('.faq-item', 'line', 60);
    add('.footer-brand,.footer-col', 'up', 60);
    // once played, the entrance classes go, so hover and open states behave normally again
    function arrive(el) {
      el.classList.add('in'); seen.unobserve(el);
      setTimeout(function () { el.className = el.className.replace(/\s*\bmo(-\w+)?\b/g, '').replace(/\s*\bin\b/, ''); }, 3200);
    }
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { arrive(e.target); } });
    }, { rootMargin: '100000px 0px -9% 0px' });   // anything above the fold line counts as seen
    var watch = function () { set.forEach(function (el) { seen.observe(el); }); };
    if (document.body.classList.contains('loaded')) watch(); else document.addEventListener('opened', watch, { once: true });   // not behind the opening
    // the end of the page can never reach that line: arriving there shows whatever is left
    window.addEventListener('scroll', function end() {
      if (window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 8) return;
      window.removeEventListener('scroll', end);
      set.forEach(function (el) { if (!el.classList.contains('in') && el.classList.contains('mo')) arrive(el); });
    }, { passive: true });

    // two statements light up word by word with the scroll
    var fills = Array.prototype.map.call(root.querySelectorAll('[data-fill]'), function (h) {
      var words = [];
      (function split(n) {
        Array.prototype.slice.call(n.childNodes).forEach(function (c) {
          if (c.nodeType === 1) return split(c);
          var f = document.createDocumentFragment();
          c.textContent.split(/( +)/).forEach(function (w) {
            if (!w || w[0] === ' ') return f.appendChild(document.createTextNode(w));
            var s = document.createElement('span'); s.className = 'fw'; s.textContent = w; words.push(s); f.appendChild(s);
          });
          n.replaceChild(f, c);
        });
      })(h);
      return { h: h, words: words };
    });
    var raf = 0;
    function light() {
      raf = 0;
      fills.forEach(function (f) {
        var t = clamp((window.innerHeight * 0.92 - f.h.getBoundingClientRect().top) / (window.innerHeight * 0.45));
        f.words.forEach(function (w, i) { w.classList.toggle('on', t * f.words.length > i + 0.2); });
      });
    }
    window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(light); }, { passive: true });
    light();
  })();

  // ── SERVICE EXAMPLES ── rows are links until this runs, then buttons that swap the example
  (function () {
    var list = root.querySelector('[data-caps]');
    if (!list) return;
    var items = Array.prototype.slice.call(list.querySelectorAll('.cap'));
    var buttons = items.map(function (item) {
      var a = item.querySelector('.cap-row'), b = document.createElement('button');
      b.type = 'button'; b.className = 'cap-row'; b.innerHTML = a.innerHTML;
      b.setAttribute('aria-controls', item.querySelector('.cap-panel').id);
      b.setAttribute('aria-expanded', item.classList.contains('is-on') ? 'true' : 'false');
      a.replaceWith(b);
      return b;
    });
    // desktop: walk through the examples until the visitor takes over
    var on = items.findIndex(function (x) { return x.classList.contains('is-on'); }), timer = 0, taken = false, over = false, inView = false;
    var side = window.matchMedia('(min-width:1000px)');
    function pick(i) { on = i; items.forEach(function (item, k) { item.classList.toggle('is-on', k === i); buttons[k].setAttribute('aria-expanded', k === i ? 'true' : 'false'); }); }
    function tour() {
      clearTimeout(timer);
      var go = !taken && !over && inView && side.matches && lively();
      list.classList.toggle('is-tour', go);
      if (go) timer = setTimeout(function () { pick((on + 1) % items.length); tour(); }, 7000);
    }
    ['pointerenter', 'focusin'].forEach(function (n) { list.addEventListener(n, function () { over = true; tour(); }); });
    ['pointerleave', 'focusout'].forEach(function (n) { list.addEventListener(n, function () { over = false; tour(); }); });
    side.addEventListener('change', tour);
    watchers.push(tour);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { inView = es[es.length - 1].isIntersecting; tour(); }, { threshold: 0.5 }).observe(list);
    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () {
        taken = true; tour();
        var before = b.getBoundingClientRect().top;
        pick(i);
        // stacked layout: a panel closing above must not push the chosen row off screen
        var shift = b.getBoundingClientRect().top - before;
        if (Math.abs(shift) > 1) window.scrollBy({ top: shift, behavior: 'instant' });
      });
    });
  })();

  // ── SKALEN SCREENS ── no autoplay: the chosen screen comes to the front
  root.querySelectorAll('[data-trio]').forEach(function (trio) {
    var phones = trio.querySelectorAll('.trio-phone'), tabs = trio.querySelectorAll('.trio-tabs button');
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t, k) { t.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
        phones.forEach(function (ph, k) { ph.dataset.pos = ['front', 'right', 'left'][(k - i + 3) % 3]; });
        trio.style.setProperty('--turn', (i - 1) * 40 + 'deg');
      });
    });
  });
})();
