// Bilingual 404 page (served by Vercel for any unknown URL).
export const notFound = () => ({
  title: 'Page not found · Page introuvable',
  desc: 'This page does not exist. Cette page n’existe pas.',
  body: `<div class="nf"><div><div class="big" aria-hidden="true">404</div>
<h1 style="font-size:clamp(1.6rem,4vw,2.4rem);margin-bottom:12px">Page not found · <span lang="fr">Page introuvable</span></h1>
<p style="max-width:520px;margin:0 auto 30px">The page you are looking for doesn’t exist or has moved. <span lang="fr">La page que vous cherchez n’existe pas ou a été déplacée.</span></p>
<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn btn-primary" href="/en/">English home</a><a class="btn btn-secondary" href="/fr/" lang="fr">Accueil en français</a></div></div></div>`,
});
