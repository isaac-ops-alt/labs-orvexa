// Bilingual 404 page (served by Vercel for any unknown URL).
import { ARROW_NE, btn, headline, orbit } from '../ui.mjs';

export const notFound = () => ({
  title: 'Page not found · Page introuvable',
  desc: 'This page does not exist. Cette page n’existe pas.',
  body: `<div class="ph nf"><div class="wrap ph-grid"><div class="ph-copy">
<p class="kick">404</p>
<h1>${headline('This page doesn’t exist.')}</h1>
<p class="ph-lede">The page you are looking for has moved or never existed. <span lang="fr">La page que vous cherchez n’existe pas ou a été déplacée.</span></p>
<div class="hx-ctas">${btn('/en/', 'English home')}<a class="hx-link" href="/fr/" lang="fr">Accueil en français${ARROW_NE}</a></div></div>
${orbit('en', true)}</div></div>`,
});
