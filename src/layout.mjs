import { ORIGIN, url } from './routes.mjs';
import { SITE, UI, MENU } from './content/common.mjs';
import { ARROW, CHEVRON, jsonld } from './ui.mjs';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const BRAND = cls => `<span class="brand-mark" aria-hidden="true"></span><span class="brand-rule" aria-hidden="true"></span><span class="brand-word" aria-hidden="true"><span class="brand-name">ORVEXA</span><span class="brand-sub">LABS</span></span>`;

function nav(lang, page) {
  const t = UI[lang], n = t.nav, other = lang === 'en' ? 'fr' : 'en';
  const here = page.alt || {};
  const drop = (id, label, items, allKey, allLabel) => `<div class="nav-item"><button class="nav-drop${page.section === id ? ' active' : ''}" type="button" aria-expanded="false" aria-controls="menu-${id}">${label} ${CHEVRON}</button>
<div class="nav-menu" id="menu-${id}">${items.map(([k, l]) => `<a href="${url(k, lang)}"${page.key === k ? ' class="active" aria-current="page"' : ''}>${l[lang][0]}<small>${l[lang][1]}</small></a>`).join('')}${allKey ? `<a class="nav-menu-all" href="${url(allKey, lang)}">${allLabel} →</a>` : ''}</div></div>`;
  const link = (k, label, sec) => `<a href="${url(k, lang)}"${page.section === sec ? ' class="active" aria-current="page"' : ''}>${label}</a>`;
  const company = [['about', { [lang]: [n.about, lang === 'en' ? 'Who we are and how we work' : 'Qui nous sommes, notre façon de travailler'] }],
    ['work', { [lang]: [n.work, lang === 'en' ? 'Client websites and our own products' : 'Sites clients et produits internes'] }],
    ['careers', { [lang]: [n.careers, lang === 'en' ? 'Join the founding technical team' : 'Rejoindre l’équipe technique fondatrice'] }],
    ['contact', { [lang]: [n.contact, lang === 'en' ? 'Project enquiries and questions' : 'Demandes de projet et questions'] }]];
  return `<nav id="nav" aria-label="${lang === 'en' ? 'Main' : 'Principale'}"><div class="container"><div class="nav-inner">
<a class="brand" href="${url('home', lang)}" aria-label="Orvexa Labs — ${lang === 'en' ? 'home' : 'accueil'}">${BRAND()}</a>
<div class="nav-links" id="navLinks">
${drop('solutions', n.solutions, MENU.solutions, 'solutions', n.allSolutions)}
${drop('services', n.services, MENU.services, 'services', n.allServices)}
${link('products', n.products, 'products')}
${link('lab', n.lab, 'lab')}
${link('insights', n.insights, 'insights')}
${drop('company', n.company, company)}
<a href="${url('book', lang)}" class="btn btn-primary btn-sm nav-cta nav-cta-m" data-track="Discovery CTA" data-track-label="nav-mobile">${t.cta} ${ARROW}</a>
</div>
<div class="nav-right">
<div class="lang-switch" role="group" aria-label="${t.language}">
<a href="${here.en || url('home', 'en')}" hreflang="en" lang="en"${lang === 'en' ? ' aria-current="true"' : ''}>EN</a><a href="${here.fr || url('home', 'fr')}" hreflang="fr" lang="fr"${lang === 'fr' ? ' aria-current="true"' : ''}>FR</a>
</div>
<a href="${url('book', lang)}" class="btn btn-primary btn-sm nav-cta" data-track="Discovery CTA" data-track-label="nav">${t.ctaShort} ${ARROW}</a>
<button class="nav-mobile-toggle" id="mobileToggle" type="button" aria-label="${n.menu}" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button>
</div>
</div></div></nav>`;
}

function footer(lang) {
  const t = UI[lang], n = t.nav;
  const col = (h, items) => `<div class="footer-col"><h5>${h}</h5>${items.map(([href, l]) => `<a href="${href}">${l}</a>`).join('')}</div>`;
  const socials = Object.entries(SITE.social).filter(([, v]) => v);
  return `<footer><div class="container"><div class="footer-inner">
<div class="footer-brand">
<a class="brand brand--footer" href="${url('home', lang)}" aria-label="Orvexa Labs">${BRAND()}</a>
<p>${t.footerAbout}</p>
<p style="font-size:.85rem;margin:0"><a href="mailto:${SITE.email}" style="color:var(--text2)">${SITE.email}</a></p>
</div>
${col(n.solutions, MENU.solutions.map(([k, l]) => [url(k, lang), l[lang][0]]).concat([[url('solutions', lang), n.allSolutions]]))}
${col(n.services, MENU.services.map(([k, l]) => [url(k, lang), l[lang][0]]))}
${col(n.company, [[url('about', lang), n.about], [url('work', lang), n.work], [url('products', lang), n.products], [url('lab', lang), n.lab], [url('insights', lang), n.insights], [url('careers', lang), n.careers]])}
${col(lang === 'en' ? 'Get in touch' : 'Nous contacter', [[url('book', lang), t.cta], [url('contact', lang), t.enquiry], [url('engagement', lang), lang === 'en' ? 'How engagements work' : 'Modèles d’engagement'], [url('privacy', lang), t.privacy], [url('terms', lang), t.terms]])}
</div>
<div class="footer-bottom">
<p>© ${new Date().getFullYear()} Orvexa Labs. ${t.rights} ${t.stage}${SITE.registration ? ' ' + SITE.registration : ''}</p>
${socials.length ? `<div class="socials">${socials.map(([k, v]) => `<a href="${v}" class="social-link" target="_blank" rel="noopener" aria-label="${k}">${k.slice(0, 2)}</a>`).join('')}</div>` : ''}
</div></div></footer>`;
}

export function layout(page, assets) {
  const { lang } = page, t = UI[lang];
  const path = page.path;
  const canonical = ORIGIN + path;
  const alt = page.alt || {};
  const ogLocale = lang === 'fr' ? 'fr_FR' : 'en_GB';
  const title = page.title.includes('Orvexa') ? page.title : `${page.title} | Orvexa Labs`;
  const i18n = { formFix: t.form.fix, formSending: t.form.sending, formError: t.form.error };
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.desc)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : ''}
<link rel="canonical" href="${canonical}">
${alt.en ? `<link rel="alternate" hreflang="en" href="${ORIGIN + alt.en}">` : ''}
${alt.fr ? `<link rel="alternate" hreflang="fr" href="${ORIGIN + alt.fr}">` : ''}
${alt.en ? `<link rel="alternate" hreflang="x-default" href="${ORIGIN + alt.en}">` : ''}
<meta property="og:site_name" content="Orvexa Labs">
<meta property="og:title" content="${esc(page.ogTitle || title)}">
<meta property="og:description" content="${esc(page.desc)}">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ORIGIN}${page.ogImage || '/assets/og-image.jpg'}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="628">
<meta property="og:locale" content="${ogLocale}"><meta property="og:locale:alternate" content="${lang === 'fr' ? 'en_GB' : 'fr_FR'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.ogTitle || title)}">
<meta name="twitter:description" content="${esc(page.desc)}">
<meta name="twitter:image" content="${ORIGIN}${page.ogImage || '/assets/og-image.jpg'}">
<meta name="theme-color" content="#080810">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Poppins:wght@500;700&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/site.css?v=${assets.css}">
<script src="/assets/js/boot.js?v=${assets.boot}"></script>
${(page.schema || []).map(jsonld).join('\n')}
</head>
<body${page.bodyClass ? ` class="${page.bodyClass}"` : ''}>
<a class="skip-link" href="#main">${t.skip}</a>
${page.loader ? `<div id="loader" aria-hidden="true"><div class="brand brand--intro"><span class="brand-mark" aria-hidden="true"></span><span class="brand-rule" aria-hidden="true"></span><span class="brand-word" aria-hidden="true"><span class="brand-name"><span>O</span><span>R</span><span>V</span><span>E</span><span>X</span><span>A</span></span><span class="brand-sub">LABS</span></span></div></div>` : ''}
<div id="progress-bar" aria-hidden="true"></div>
<button id="back-to-top" type="button" aria-label="${t.backTop}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg></button>
${nav(lang, page)}
<main id="main" class="page" tabindex="-1">
${page.body}
</main>
${footer(lang)}
<script type="application/json" id="i18n">${JSON.stringify(i18n)}</script>
<script src="/assets/js/app.js?v=${assets.app}" defer></script>
</body>
</html>`;
}
