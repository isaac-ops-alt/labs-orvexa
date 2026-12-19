// Static site generator for orvexalab.tech — no dependencies, Node 18+.
//   node src/build.mjs   → writes the complete site to ./dist (what Vercel serves)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { ORIGIN, ROUTES } from './routes.mjs';
import { layout } from './layout.mjs';
import { PAGES } from './content/index.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const STATIC = path.join(ROOT, 'src', 'static');
const hash = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 10);
const write = (rel, data) => { const f = path.join(DIST, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
const copyDir = (from, to) => { fs.mkdirSync(to, { recursive: true }); for (const e of fs.readdirSync(from, { withFileTypes: true })) { const a = path.join(from, e.name), b = path.join(to, e.name); if (e.isDirectory()) { fs.mkdirSync(b, { recursive: true }); copyDir(a, b); } else fs.copyFileSync(a, b); } };

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// ── assets ──
copyDir(path.join(ROOT, 'assets'), path.join(DIST, 'assets'));
for (const legacy of ['logo.png', 'Orvexa logo.png']) if (fs.existsSync(path.join(ROOT, legacy))) fs.copyFileSync(path.join(ROOT, legacy), path.join(DIST, legacy));
const css = [fs.readFileSync(path.join(STATIC, 'css/site.css'), 'utf8'), fs.readFileSync(path.join(STATIC, 'css/additions.css'), 'utf8'), fs.readFileSync(path.join(STATIC, 'css/season.css'), 'utf8')].join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '').split('\n').map(l => l.trim()).filter(Boolean).join('\n');
const js = '(function(){"use strict";\n' + fs.readFileSync(path.join(STATIC, 'js/motion.js'), 'utf8') + '\n' + fs.readFileSync(path.join(STATIC, 'js/ui.js'), 'utf8') + '\n' + fs.readFileSync(path.join(STATIC, 'js/season.js'), 'utf8') + '\n})();\n';
const boot = fs.readFileSync(path.join(STATIC, 'js/boot.js'), 'utf8');
write('assets/css/site.css', css);
write('assets/js/app.js', js);
write('assets/js/boot.js', boot);
write('assets/js/lang-root.js', fs.readFileSync(path.join(STATIC, 'js/lang-root.js'), 'utf8'));
const assets = { css: hash(css), app: hash(js), boot: hash(boot) };


// French typography in visible text only (never inside tags, scripts or styles):
// narrow no-break space before ; ! ? and no-break space before : and inside « », typographic apostrophes.
function frTypography(html) {
  return html.replace(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)|([^<]+)/g, (m, tag, text) => {
    if (tag) return tag;
    return text
      .replace(/'/g, '\u2019')
      .replace(/[ \u00A0]+([;!?])/g, '\u202F$1')
      .replace(/[ \u00A0]+:(?=\s|$)/g, '\u00A0:')
      .replace(/«[ \u00A0]*/g, '«\u00A0').replace(/[ \u00A0]*»/g, '\u00A0»');
  });
}

// ── pages ──
const built = [];
for (const p of PAGES) {
  const r = ROUTES[p.key];
  if (!r) throw new Error('No route for ' + p.key);
  for (const lang of ['en', 'fr']) {
    const c = p.render(lang);
    const page = { key: p.key, section: p.section, lang, path: r[lang], alt: { en: r.en, fr: r.fr }, ...c };
    const html = lang === 'fr' ? frTypography(layout(page, assets)) : layout(page, assets);
    write(path.join(r[lang], 'index.html'), html);
    built.push({ path: r[lang], key: p.key, lang, noindex: c.noindex });
  }
}

// ── root: language entry point ──
write('index.html', `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Orvexa Labs — Technology, AI &amp; Software</title>
<meta name="description" content="Orvexa Labs designs software, integrates AI and automates business operations — in English and French.">
<link rel="canonical" href="${ORIGIN}/en/">
<link rel="alternate" hreflang="en" href="${ORIGIN}/en/"><link rel="alternate" hreflang="fr" href="${ORIGIN}/fr/"><link rel="alternate" hreflang="x-default" href="${ORIGIN}/en/">
<meta property="og:title" content="Orvexa Labs — Technology, AI &amp; Software"><meta property="og:image" content="${ORIGIN}/assets/og-image.jpg"><meta property="og:url" content="${ORIGIN}/"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/assets/favicon.png"><meta name="theme-color" content="#080810">
<script src="/assets/js/lang-root.js?v=${hash(fs.readFileSync(path.join(STATIC, 'js/lang-root.js'), 'utf8'))}"></script>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#080810;color:#f0eeff;font:16px/1.6 system-ui,sans-serif}a{color:#C084FC;margin:0 12px;font-weight:600}</style>
</head><body><p><a href="/en/" hreflang="en">English</a> · <a href="/fr/" hreflang="fr">Français</a></p></body></html>`);

// ── 404 ──
const nf = (await import('./content/notfound.mjs')).notFound;
write('404.html', layout({ key: '404', lang: 'en', path: '/404.html', alt: {}, noindex: true, ...nf() }, assets).replace('<link rel="canonical" href="https://orvexalab.tech/404.html">', ''));

// ── sitemap + robots ──
const byKey = {};
built.filter(b => !b.noindex).forEach(b => { (byKey[b.key] = byKey[b.key] || {})[b.lang] = b.path; });
const today = new Date().toISOString().slice(0, 10);
const urls = Object.values(byKey).flatMap(alts => Object.values(alts).map(p => `  <url><loc>${ORIGIN}${p}</loc><lastmod>${today}</lastmod>${Object.entries(alts).map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN}${h}"/>`).join('')}${alts.en ? `<xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${alts.en}"/>` : ''}</url>`));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);

console.log(`built ${built.length} pages (+ root, 404) · css ${(css.length / 1024).toFixed(0)} KB · js ${(js.length / 1024).toFixed(0)} KB`);
