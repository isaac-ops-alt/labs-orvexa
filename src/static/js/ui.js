// ════════════════════════════════
//  SITE UI (multi-page build)
// ════════════════════════════════
const LANG = document.documentElement.lang === 'fr' ? 'fr' : 'en';
const I18N = (() => { try { return JSON.parse(document.getElementById('i18n').textContent); } catch (e) { return {}; } })();

// ── Privacy-conscious analytics hook ──
// No provider is installed. When one is approved (e.g. Plausible or Vercel Web
// Analytics), it only needs to expose window.plausible or window.va. Events carry
// a name and non-personal properties only — never form contents or contact details.
function track(name, props) {
  try {
    const p = Object.assign({ lang: LANG }, props || {});
    if (window.plausible) window.plausible(name, { props: p });
    else if (window.va) window.va('event', { name: name, data: p });
  } catch (e) {}
}
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('[data-track]');
  if (t) track(t.dataset.track, { label: t.dataset.trackLabel || '', path: location.pathname });
});

// ── Language preference ──
document.querySelectorAll('.lang-switch a').forEach(a => a.addEventListener('click', () => {
  try { localStorage.setItem('orvx-lang', a.hreflang); } catch (e) {}
  track('Language Switch', { to: a.hreflang });
}));

// ── Mobile nav + dropdowns ──
(function() {
  const links = document.getElementById('navLinks');
  const toggle = document.getElementById('mobileToggle');
  if (!links || !toggle) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  const items = Array.from(links.querySelectorAll('.nav-item'));
  const closeAll = except => items.forEach(i => { if (i !== except) { i.classList.remove('open'); const b = i.querySelector('.nav-drop'); if (b) b.setAttribute('aria-expanded', 'false'); } });
  items.forEach(item => {
    const btn = item.querySelector('.nav-drop');
    if (!btn) return;
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = !item.classList.contains('open');
      closeAll(item);
      item.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // desktop: open on hover for pointer users
    if (FINE) {
      let t;
      item.addEventListener('mouseenter', () => { if (window.innerWidth <= 1080) return; clearTimeout(t); closeAll(item); item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); });
      item.addEventListener('mouseleave', () => { if (window.innerWidth <= 1080) return; t = setTimeout(() => { item.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }, 160); });
    }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.nav-item')) closeAll(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = items.find(i => i.classList.contains('open'));
    closeAll();
    if (open) open.querySelector('.nav-drop').focus();
    else if (links.classList.contains('open')) { toggle.click(); toggle.focus(); }
  });
})();

// ── Back to top ──
(function() {
  const b = document.getElementById('back-to-top');
  if (b) b.addEventListener('click', () => window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }));
})();

// ── FAQ ──
document.querySelectorAll('.faq-q').forEach(q => q.addEventListener('click', () => {
  const item = q.parentElement, wasOpen = item.classList.contains('open');
  item.parentElement.querySelectorAll('.faq-item.open').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
  if (!wasOpen) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); }
}));

// ── WORK FILTER ──
document.querySelectorAll('.filter-tab').forEach(btn => btn.addEventListener('click', () => {
  const cat = btn.dataset.filter;
  document.querySelectorAll('.filter-tab').forEach(t => { t.classList.toggle('active', t === btn); t.setAttribute('aria-pressed', t === btn ? 'true' : 'false'); });
  let idx = 0;
  document.querySelectorAll('#workGrid .work-card').forEach(card => {
    const show = cat === 'all' || (card.dataset.cat || '').split(' ').includes(cat);
    card.style.display = show ? '' : 'none';
    if (show && !RM) { card.style.animation = 'none'; const d = idx++ * 0.06; requestAnimationFrame(() => { card.style.animation = `cardFilterIn .4s cubic-bezier(0.16,1,0.3,1) ${d}s backwards`; }); }
  });
}));

// ── Pill multi-select (keyboard accessible: they are <button aria-pressed>) ──
document.querySelectorAll('.pill-check').forEach(p => p.addEventListener('click', () => {
  const on = p.classList.toggle('active');
  p.setAttribute('aria-pressed', on ? 'true' : 'false');
}));

// ── FORMS ──
// Enquiries are delivered by Formspree (server-side validation, spam filtering and
// rate limiting happen there). Success is shown only after Formspree confirms receipt.
(function() {
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  document.querySelectorAll('form[data-enquiry]').forEach(form => {
    const status = form.querySelector('.form-status');
    const btn = form.querySelector('button[type=submit]');
    const success = document.getElementById(form.dataset.success);
    const startedAt = Date.now();
    function setErr(group, on) { if (group) group.classList.toggle('invalid', on); }
    function validate() {
      let ok = true, first = null;
      form.querySelectorAll('[data-required]').forEach(input => {
        const v = input.value.trim();
        const bad = !v || (input.type === 'email' && !EMAIL.test(v)) || (input.maxLength > 0 && v.length > input.maxLength);
        setErr(input.closest('.form-group'), bad);
        input.setAttribute('aria-invalid', bad ? 'true' : 'false');
        if (bad) { ok = false; if (!first) first = input; }
      });
      const consent = form.querySelector('[name=consent]');
      if (consent) { setErr(consent.closest('.form-group'), !consent.checked); if (!consent.checked) { ok = false; first = first || consent; } }
      if (first) first.focus();
      return ok;
    }
    form.addEventListener('input', e => { const g = e.target.closest('.form-group'); if (g && g.classList.contains('invalid')) setErr(g, false); });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      status.textContent = ''; status.className = 'form-status';
      if (!validate()) { status.textContent = I18N.formFix || 'Please check the highlighted fields.'; status.classList.add('error'); return; }
      // bots: honeypot filled or submitted implausibly fast
      if (form.querySelector('[name=_gotcha]').value || Date.now() - startedAt < 2500) { status.textContent = I18N.formError || 'Something went wrong.'; status.classList.add('error'); return; }
      const data = {};
      new FormData(form).forEach((v, k) => { if (k === '_gotcha' || k === 'consent') return; data[k] = data[k] ? data[k] + ', ' + v : v; });
      const pills = form.querySelectorAll('.pill-check.active');
      if (pills.length) data.services = Array.from(pills).map(p => p.dataset.value).join(', ');
      data.language = LANG; data.page = location.pathname;
      const label = btn.innerHTML;
      btn.disabled = true; btn.textContent = I18N.formSending || 'Sending…';
      try {
        const res = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error('status ' + res.status);
        form.hidden = true;
        if (success) { success.classList.add('show'); success.setAttribute('tabindex', '-1'); success.focus(); }
        track(form.dataset.enquiry === 'waitlist' ? 'Waitlist Submit' : 'Enquiry Submit', { form: form.dataset.enquiry });
      } catch (err) {
        btn.disabled = false; btn.innerHTML = label;
        status.textContent = I18N.formError || 'Your message could not be sent. Please try again, or email strategy@orvexalab.tech.';
        status.classList.add('error');
      }
    });
  });
})();

