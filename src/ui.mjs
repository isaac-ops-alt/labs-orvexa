// Small HTML building blocks shared by every page. Content is authored by us (no user
// input reaches the build), so strings are inserted as trusted HTML.
export const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
export const ARROW_NE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><path d="M2 22 22 2M5 2h17v17"/></svg>';
export const ARROW_DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 2v20M3.5 13.5 12 22l8.5-8.5"/></svg>';
export const CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

const P = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICON = {
  code: P('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>'),
  phone: P('<rect x="6.5" y="2.5" width="11" height="19" rx="2.2"/><path d="M11 18.5h2"/>'),
  ai: P('<circle cx="12" cy="12" r="2.6"/><circle cx="5" cy="6" r="1.8"/><circle cx="19" cy="6" r="1.8"/><circle cx="5" cy="18" r="1.8"/><circle cx="19" cy="18" r="1.8"/><path d="M6.5 7.2l3.5 3M17.5 7.2l-3.5 3M6.5 16.8l3.5-3M17.5 16.8l-3.5-3"/>'),
  flow: P('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4a3 3 0 0 1 3 3V14"/><path d="M14.5 11.5L17 14l2.5-2.5"/>'),
  compass: P('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
  shield: P('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
  cloud: P('<path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.2 3.2 0 0 0 7 18z"/>'),
  grad: P('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'),
  store: P('<path d="M4 10v10h16V10"/><path d="M3 4h18l-1.5 6h-15z"/><path d="M10 20v-5h4v5"/>'),
  car: P('<path d="M5 16h14l-1.5-5.5A2 2 0 0 0 15.6 9H8.4a2 2 0 0 0-1.9 1.5z"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/><path d="M3 16h2M19 16h2"/>'),
  briefcase: P('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>'),
  building: P('<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 21v-4h6v4M8 7h2M14 7h2M8 11h2M14 11h2"/>'),
  truck: P('<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>'),
  repeat: P('<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>'),
  layers: P('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'),
  hand: P('<path d="M7 11V6a1.5 1.5 0 0 1 3 0v5M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12"/><path d="M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.7L3.5 14a1.6 1.6 0 0 1 2.6-1.8L7 13.5"/>'),
  eye: P('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  plug: P('<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0zM12 17v5"/>'),
  scale: P('<path d="M3 20h18M6 20V10M12 20V4M18 20v-7"/>'),
  lock: P('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  spark: P('<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>'),
  chat: P('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  doc: P('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
  user: P('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  info: P('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>'),
  flask: P('<path d="M9 3h6M10 3v6L4.5 18.5A1.8 1.8 0 0 0 6 21h12a1.8 1.8 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>'),
  people: P('<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>'),
};

// primary = violet block, anything else = underlined text link
export const btn = (href, label, o = {}) => {
  const tr = o.track ? ` data-track="${o.track}"${o.trackLabel ? ` data-track-label="${o.trackLabel}"` : ''}` : '';
  const ext = o.external ? ' target="_blank" rel="noopener"' : '';
  return `<a href="${href}" class="${(o.kind || 'primary') === 'primary' ? 'hx-btn' : 'hx-link'}"${tr}${ext}>${label}${ARROW_NE}</a>`;
};

export const crumbs = list => `<nav class="crumbs" aria-label="Breadcrumb">${list.map(([label, href], i) =>
  (i ? '<span aria-hidden="true">/</span>' : '') + (href ? `<a href="${href}">${label}</a>` : `<span aria-current="page">${label}</span>`)).join('')}</nav>`;

// The turning mark. `small` always uses the lighter film (inner pages show it at a smaller size).
export const orbit = (lang, small) => {
  const film = '/assets/home/orvexa-orbit';
  // homepage film: one bead is missing from it, ion.js draws that one so that it can leave
  const src = small ? `data-video="${film}-small.mp4" data-video-small="${film}-small.mp4"` : `data-video="${film}-ion.mp4" data-video-small="${film}-ion-small.mp4" data-ion="/assets/home/orvexa-ion.webp"`;
  return `<div class="orbit" data-orbit ${src} aria-hidden="true"><picture><source media="(max-width:599px)" srcset="${film}-small.webp" width="704" height="598"><img src="${film}.webp" srcset="${film}-small.webp 704w, ${film}.webp 1056w" sizes="${small ? '(min-width:900px) 44vw, 70vw' : '(min-width:900px) min(50vw,804px), 600px'}" alt="" width="1056" height="896" fetchpriority="high" decoding="async"></picture></div>
<button class="hold" type="button" data-hold hidden aria-pressed="false" aria-label="${lang === 'en' ? 'Pause animations' : 'Mettre les animations en pause'}"><i aria-hidden="true"></i></button>`;
};

// Headline: words rise one after the other, a final full stop becomes the violet dot.
export const headline = html => {
  const dot = /\.$/.test(html);
  let i = 0;
  const words = html.replace(/\.$/, '').split(/ (?![?!;:»])(?<!« )/);
  return words.map((w, k) => `<span class="wd" style="--i:${i++}">${w}${dot && k === words.length - 1 ? '<span class="dot">.</span>' : ''}</span>`).join(' ');
};
const plain = html => html.replace(/<[^>]+>/g, '');

export const pageHero = ({ lang, crumbs: c, label, h1, lede, ctas = '', after = '' }) => {
  const last = c && c[c.length - 1][0], n = plain(h1).length;
  return `
<div class="ph${after ? ' ph-solo' : ''}"><div class="wrap ph-grid"><div class="ph-copy">
${c ? crumbs(c) : ''}${label && label !== last ? `<p class="kick">${label}</p>` : ''}
<h1${n > 44 ? ' class="long"' : ''}>${headline(h1)}</h1>
${lede ? `<p class="ph-lede">${lede}</p>` : ''}
${ctas ? `<div class="hx-ctas">${ctas}</div>` : ''}</div>
${after ? '' : orbit(lang, true)}</div>
${after || '<div class="wrap"><div class="rule"><span class="marker" data-marker></span></div></div>'}</div>`;
};

// `duo`: heading on the left, content on the right (used for questions)
export const section = (inner, o = {}) => `<section${o.id ? ` id="${o.id}"` : ''} class="${['sec', o.cls || ''].join(' ').trim()}"><div class="wrap${o.duo ? ' duo' : ''}">${inner}</div></section>`;

export const title = ({ label, h2, p }) => `<div class="head">${label ? `<p class="kick">${label}</p>` : ''}<h2>${h2}</h2>${p ? `<p class="sub">${p}</p>` : ''}</div>`;

export const faq = items => `<div class="faq-list">${items.map(([q, a]) => `<div class="faq-item"><button class="faq-q" type="button" aria-expanded="false">${q}<span class="icon" aria-hidden="true">+</span></button><div class="faq-a"><div class="faq-a-in">${a}</div></div></div>`).join('')}</div>`;

export const ctaBlock = ({ h2, p, primary, secondary }) => `<section class="close"><div class="wrap">
<span class="close-mark" aria-hidden="true"></span>
<h2 data-fill>${h2}</h2><p class="sub">${p}</p><div class="hx-ctas">${primary}${secondary || ''}</div></div></section>`;

export const note = html => `<div class="note">${ICON.info}<div>${html}</div></div>`;

export const ticks = list => `<ul class="ticks">${list.map(x => `<li>${x}</li>`).join('')}</ul>`;

const n2 = n => String(n).padStart(2, '0');
export const stages = list => `<ol class="steps">${list.map((s, i) => `<li><span class="more-n" aria-hidden="true">${n2(i + 1)}</span><h3>${s[0]}</h3><p>${s[1]}</p>${s[2] ? `<p class="out"><span>${s[3] || ''}</span>${s[2]}</p>` : ''}</li>`).join('')}</ol>`;

// a list of destinations: icon, name, one line, arrow
export const row = ({ href, icon, name, text, tag, go }) => `<li><a class="row" href="${href}"><span class="ico">${ICON[icon]}</span><h3>${name}</h3><p>${tag ? `<span class="tag">${tag}</span>` : ''}${text}</p><span class="go"><span>${go}</span>${ARROW_NE}</span></a></li>`;

export const jsonld = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
