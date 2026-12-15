import { url, addRoute } from '../routes.mjs';
import { btn, pageHero, section, title, ctaBlock, note, ticks, ARROW } from '../ui.mjs';
import { UI } from './common.mjs';

// ── PORTFOLIO DATA ──
// classification: 'client' | 'internal' | 'demo' | 'concept' | 'product'
// `published: false` keeps an entry out of every public page, sitemap and bundle.
// Outcomes are left empty unless the founder supplies evidence.
export const PROJECTS = [
  {
    slug: 'spray-artists-leicester', shot: 'spray-artists', published: true, classification: 'client', cats: ['automotive', 'local'],
    name: 'Spray Artists Leicester', link: 'https://sprayartistsleicester.com/', place: { en: 'Leicester, United Kingdom', fr: 'Leicester, Royaume-Uni' },
    sector: { en: 'Automotive · Car body repair', fr: 'Automobile · Carrosserie' },
    summary: { en: 'A premium website for a car body repair and respray business, built around showing the quality of the work and making quote requests easy.', fr: 'Un site haut de gamme pour un atelier de carrosserie et de peinture automobile, pensé pour mettre en valeur la qualité du travail et faciliter les demandes de devis.' },
    challenge: { en: 'A local bodywork business needed to present its work credibly online and give customers a quick way to ask for a quote.', fr: 'Un atelier de carrosserie local devait présenter son travail de façon crédible en ligne et offrir aux clients un moyen rapide de demander un devis.' },
    objectives: { en: ['Present the business and its services clearly', 'Show real work through a before/after gallery', 'Turn visits into quote requests by phone, WhatsApp or form', 'Lay solid foundations for local search'], fr: ['Présenter clairement l’entreprise et ses services', 'Montrer le travail réalisé grâce à une galerie avant/après', 'Transformer les visites en demandes de devis par téléphone, WhatsApp ou formulaire', 'Poser des bases solides pour le référencement local'] },
    features: { en: ['Dark, premium visual identity', 'Before/after gallery', 'Quote request form', 'Click-to-call and WhatsApp contact', 'Mobile-first responsive layout', 'Local SEO foundations (structure and metadata)'], fr: ['Identité visuelle sombre et haut de gamme', 'Galerie avant/après', 'Formulaire de demande de devis', 'Contact direct par appel et WhatsApp', 'Mise en page responsive pensée mobile', 'Bases de référencement local (structure et métadonnées)'] },
  },
  {
    slug: 'miss-b-catering', shot: 'miss-b-catering', published: true, classification: 'client', cats: ['hospitality', 'local'],
    name: 'Miss B Catering Services', link: 'https://missbcateringservices.com', place: { en: 'Leicester, United Kingdom', fr: 'Leicester, Royaume-Uni' },
    sector: { en: 'Hospitality · Catering', fr: 'Restauration · Traiteur' },
    summary: { en: 'A warm brand website for an African, Caribbean and English catering business, with a browsable menu, packages and a quote request flow.', fr: 'Un site chaleureux pour un traiteur aux cuisines africaine, caribéenne et anglaise, avec menu consultable, formules et demande de devis.' },
    challenge: { en: 'A catering business serving several cuisines needed customers to understand its menus and packages quickly and get in touch for events.', fr: 'Un traiteur proposant plusieurs cuisines voulait que ses clients comprennent rapidement ses menus et formules, puis le contactent pour leurs événements.' },
    objectives: { en: ['Present three cuisines in one coherent brand', 'Make menus and packages easy to browse', 'Encourage event and quote enquiries'], fr: ['Présenter trois cuisines au sein d’une même marque', 'Rendre les menus et les formules faciles à consulter', 'Encourager les demandes de devis pour les événements'] },
    features: { en: ['Filterable menu by cuisine', 'Tiered catering packages', 'Lightbox photo gallery', 'Quote and booking request form', 'Cookie consent banner', 'Responsive layout'], fr: ['Menu filtrable par cuisine', 'Formules de prestation par niveau', 'Galerie photo en visionneuse', 'Formulaire de devis et de réservation', 'Bandeau de consentement aux cookies', 'Mise en page responsive'] },
  },
  {
    slug: 'the-ways-of-sam', shot: 'the-ways-of-sam', published: true, classification: 'client', cats: ['personal'],
    name: 'The Ways of Sam', link: 'https://thewaysofsam.vercel.app', place: { en: 'Mansfield & Nottingham, United Kingdom', fr: 'Mansfield et Nottingham, Royaume-Uni' },
    sector: { en: 'Personal brand · Makeup & hair', fr: 'Marque personnelle · Maquillage et coiffure' },
    summary: { en: 'A luxury personal-brand website for a makeup artist and hair stylist, led by video and imagery, with a booking request form.', fr: 'Un site de marque personnelle haut de gamme pour une maquilleuse-coiffeuse, porté par la vidéo et l’image, avec formulaire de réservation.' },
    challenge: { en: 'A beauty professional needed an online presence that reflects the standard of her work and lets premium clients request bookings.', fr: 'Une professionnelle de la beauté avait besoin d’une présence en ligne à la hauteur de son travail, permettant à une clientèle exigeante de demander un rendez-vous.' },
    objectives: { en: ['Convey a luxury brand from the first screen', 'Show a portfolio of real work', 'Make booking requests simple'], fr: ['Affirmer une image haut de gamme dès le premier écran', 'Présenter un portfolio de réalisations', 'Simplifier les demandes de réservation'] },
    features: { en: ['Full-screen video hero', 'Masonry image gallery', 'Services and reviews sections', 'Booking request form', 'Responsive layout'], fr: ['Vidéo plein écran en ouverture', 'Galerie d’images en mosaïque', 'Sections services et avis', 'Formulaire de demande de réservation', 'Mise en page responsive'] },
  },
  {
    slug: 'jc-motor', shot: 'jc-motors', published: true, classification: 'client', cats: ['automotive', 'local'],
    name: 'JC Motor', link: 'https://jcmotors-lilac.vercel.app', place: { en: 'Leicester, United Kingdom', fr: 'Leicester, Royaume-Uni' },
    sector: { en: 'Automotive · Independent garage', fr: 'Automobile · Garage indépendant' },
    summary: { en: 'A bold website for an independent garage, structured around its services and a simple service-booking enquiry.', fr: 'Un site affirmé pour un garage indépendant, organisé autour de ses services et d’une demande de rendez-vous simple.' },
    challenge: { en: 'An independent garage needed to explain its services clearly and make it easy for drivers to book a service or call.', fr: 'Un garage indépendant devait présenter clairement ses services et permettre aux automobilistes de réserver un entretien ou d’appeler facilement.' },
    objectives: { en: ['Present services in a scannable way', 'Make booking and calling one tap away on mobile', 'Show the garage’s reviews and track record as stated by the business'], fr: ['Présenter les services de façon lisible', 'Rendre la réservation et l’appel accessibles en un geste sur mobile', 'Mettre en avant les avis et l’historique du garage, tels que communiqués par l’entreprise'] },
    features: { en: ['Services grid', 'Booking enquiry form', 'Reviews section', 'Click-to-call header', 'Responsive layout'], fr: ['Grille des services', 'Formulaire de demande de rendez-vous', 'Section avis clients', 'Appel direct depuis l’en-tête', 'Mise en page responsive'] },
  },
  {
    slug: 'massawa-cleaning', shot: 'massawa-cleaning', published: true, classification: 'client', cats: ['services'],
    name: 'Massawa Cleaning Company', link: 'https://massawacleaning.vercel.app', place: { en: 'Ottawa, Canada', fr: 'Ottawa, Canada' },
    sector: { en: 'Service business · Cleaning', fr: 'Services · Nettoyage' },
    summary: { en: 'A booking-focused website for a cleaning company, with a clear process, service areas and a quote request form.', fr: 'Un site orienté réservation pour une entreprise de nettoyage, avec un processus clair, les zones desservies et un formulaire de devis.' },
    challenge: { en: 'A cleaning company needed prospective customers to understand how it works and request a quote without friction.', fr: 'Une entreprise de nettoyage voulait que ses prospects comprennent son fonctionnement et demandent un devis sans difficulté.' },
    objectives: { en: ['Explain the service in a few clear steps', 'Show where the company operates', 'Make quote and booking requests easy'], fr: ['Expliquer le service en quelques étapes claires', 'Indiquer les zones d’intervention', 'Faciliter les demandes de devis et de réservation'] },
    features: { en: ['Booking-focused page structure', 'Four-step process section', 'Service area coverage', 'Quote request form', 'Responsive layout'], fr: ['Structure de page orientée réservation', 'Processus présenté en quatre étapes', 'Zones desservies', 'Formulaire de demande de devis', 'Mise en page responsive'] },
  },
  {
    // Luxing has been rebuilt as Fitwear at the same address. Hidden until the founder
    // confirms Fitwear's final URL, scope and status (see docs/VERIFICATION.md).
    slug: 'fitwear', shot: 'luxing', published: false, classification: 'client', cats: ['ecommerce'],
    name: 'Fitwear', link: 'https://luxing-two.vercel.app/', place: { en: 'Douala, Cameroon', fr: 'Douala, Cameroun' },
    sector: { en: 'Retail · Sports apparel e-commerce', fr: 'Commerce · E-commerce d’équipement sportif' },
    summary: { en: 'A French-language e-commerce website for football kits and sports equipment.', fr: 'Une boutique en ligne en français pour maillots de football et équipements sportifs.' },
    challenge: { en: 'To be confirmed with the founder.', fr: 'À confirmer avec le fondateur.' },
    objectives: { en: [], fr: [] }, features: { en: [], fr: [] },
  },
];

export const CLASS = {
  client: { en: 'Client website', fr: 'Site client', pill: '' },
  internal: { en: 'Internal venture', fr: 'Projet interne', pill: 'amber' },
  demo: { en: 'Demonstration', fr: 'Démonstration', pill: 'muted' },
  concept: { en: 'Concept project', fr: 'Projet conceptuel', pill: 'muted' },
  product: { en: 'Product in development', fr: 'Produit en développement', pill: 'amber' },
};

const live = PROJECTS.filter(p => p.published);
live.forEach(p => addRoute('case-' + p.slug, `/en/work/${p.slug}/`, `/fr/realisations/${p.slug}/`));

export const workCard = (p, lang) => `<a class="work-card" href="${url('case-' + p.slug, lang)}" data-cat="${p.cats.join(' ')}">
<div class="work-card-img"><img class="shot" src="/assets/work/${p.shot}-desktop.webp" alt="${lang === 'en' ? 'Homepage of' : 'Page d’accueil de'} ${p.name}" width="1200" height="750" loading="lazy" decoding="async"></div>
<div class="work-card-body"><div class="work-badges"><span class="pill ${CLASS[p.classification].pill}">${CLASS[p.classification][lang]}</span><span class="pill muted">${p.place[lang].split(',').pop().trim()}</span></div>
<div class="work-tag">${p.sector[lang]}</div><h3 style="font-size:1.08rem;margin-bottom:8px">${p.name}</h3><p>${p.summary[lang]}</p>
<span class="work-visit">${lang === 'en' ? 'Read the case study' : 'Voir l’étude de cas'} →</span></div></a>`;

const skalenCard = lang => `<a class="work-card" href="${url('products', lang)}" data-cat="product">
<div class="work-card-img"><div class="mock mock-skalen"><img class="wk-word" src="/assets/skalen-wordmark.png" alt="Skalen" width="1179" height="228" loading="lazy"><div class="wk-phone" aria-hidden="true"><img src="/assets/skalen/skalen-today.webp" alt="" width="600" height="1298" loading="lazy" decoding="async"></div></div></div>
<div class="work-card-body"><div class="work-badges"><span class="pill amber">${CLASS.product[lang]}</span><span class="pill muted">Orvexa Labs</span></div>
<div class="work-tag">${lang === 'en' ? 'Digital wellbeing' : 'Bien-être numérique'}</div><h3 style="font-size:1.08rem;margin-bottom:8px">Skalen</h3>
<p>${lang === 'en' ? 'Our own digital wellbeing product, currently in development. Not yet available to the public.' : 'Notre propre produit de bien-être numérique, actuellement en développement. Pas encore disponible au public.'}</p>
<span class="work-visit">${lang === 'en' ? 'About Skalen' : 'Découvrir Skalen'} →</span></div></a>`;

const workIndex = {
  key: 'work', section: 'company',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
    const tabs = [['all', t('All', 'Tout')], ['automotive', t('Automotive', 'Automobile')], ['local', t('Local businesses', 'Commerces locaux')], ['hospitality', t('Hospitality', 'Restauration')], ['personal', t('Personal brand', 'Marque personnelle')], ['services', t('Services', 'Services')], ['product', t('Our products', 'Nos produits')]];
    return {
      title: t('Selected Work — Client Websites & Products', 'Réalisations — sites clients et produits'),
      desc: t('Websites Orvexa Labs has built for businesses in the UK and Canada, and the products we are developing ourselves. Each project is clearly labelled.', 'Sites web réalisés par Orvexa Labs pour des entreprises au Royaume-Uni et au Canada, et produits que nous développons. Chaque projet est clairement identifié.'),
      body: pageHero({ crumbs: [[t('Home', 'Accueil'), url('home', lang)], [t('Selected work', 'Réalisations')]], label: t('Selected work', 'Réalisations'),
        h1: t('Work we can <span class="grad-text">show you</span>.', 'Des réalisations <span class="grad-text">concrètes</span>.'),
        lede: t('Websites we have designed and built for businesses, and the products we are developing ourselves. Every project carries a label, so you always know what you are looking at.', 'Des sites que nous avons conçus et développés pour des entreprises, et les produits que nous développons nous-mêmes. Chaque projet est étiqueté : vous savez toujours ce que vous regardez.') })
        + section(`<div class="filter-tabs" role="group" aria-label="${t('Filter projects', 'Filtrer les projets')}">${tabs.map(([k, l], i) => `<button type="button" class="filter-tab${i ? '' : ' active'}" data-filter="${k}" aria-pressed="${i ? 'false' : 'true'}">${l}</button>`).join('')}</div>
<div class="work-grid" id="workGrid">${live.map(p => workCard(p, lang)).join('')}${skalenCard(lang)}</div>
<div style="margin-top:36px">${note(t('<strong>How to read these labels.</strong> “Client website” means a site built for a named business. We do not publish results such as traffic, enquiries or revenue unless the client has shared evidence and agreed to it, and a business’s own ratings or statistics shown on its website are not claims about our work.', '<strong>Comment lire ces étiquettes.</strong> « Site client » désigne un site réalisé pour une entreprise identifiée. Nous ne publions aucun résultat (trafic, demandes, chiffre d’affaires) sans preuve fournie et accord du client, et les notes ou chiffres affichés par une entreprise sur son propre site ne sont pas des affirmations sur notre travail.'))}</div>`, { cls: 'tight' })
        + ctaBlock({ label: t('Your project', 'Votre projet'), h2: t('Have something similar in mind?', 'Un projet similaire en tête ?'), p: t('Tell us about your business and what you need your website or platform to do.', 'Parlez-nous de votre activité et de ce que votre site ou votre plateforme doit accomplir.'),
          primary: btn(url('book', lang), UI[lang].cta, { track: 'Discovery CTA', trackLabel: 'work' }), secondary: btn(url('contact', lang), UI[lang].enquiry, { kind: 'secondary' }) }),
    };
  },
};

const caseStudies = live.map(p => ({
  key: 'case-' + p.slug, section: 'company',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
    const c = CLASS[p.classification];
    const host = p.link.replace(/^https?:\/\//, '').replace(/\/$/, '');
    return {
      title: `${p.name} — ${t('Case study', 'Étude de cas')}`,
      desc: `${p.summary[lang]}`,
      ogImage: `/assets/work/${p.shot}-desktop.webp`,
      schema: [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: t('Home', 'Accueil'), item: 'https://orvexalab.tech' + url('home', lang) },
        { '@type': 'ListItem', position: 2, name: t('Selected work', 'Réalisations'), item: 'https://orvexalab.tech' + url('work', lang) },
        { '@type': 'ListItem', position: 3, name: p.name }] }],
      body: pageHero({ crumbs: [[t('Home', 'Accueil'), url('home', lang)], [t('Selected work', 'Réalisations'), url('work', lang)], [p.name]],
        label: p.sector[lang], h1: p.name, lede: p.summary[lang],
        ctas: btn(p.link, t('Visit the live site', 'Voir le site en ligne'), { kind: 'secondary', external: true, track: 'Portfolio Link', trackLabel: p.slug }),
        after: `<div class="case-meta">
<div><b>${t('Classification', 'Type de projet')}</b><span>${c[lang]}</span></div>
<div><b>${t('Sector', 'Secteur')}</b><span>${p.sector[lang]}</span></div>
<div><b>${t('Location', 'Localisation')}</b><span>${p.place[lang]}</span></div>
<div><b>${t('Delivered', 'Livrable')}</b><span>${t('Website design & build', 'Conception et développement du site')}</span></div></div>
<div class="case-hero-shot"><div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>${host}</span></div><img src="/assets/work/${p.shot}-desktop.webp" alt="${t('Desktop homepage of', 'Page d’accueil sur ordinateur de')} ${p.name}" width="1200" height="750" decoding="async"></div>` })
        + section(`<div class="split"><div>
<div class="section-label">${t('The challenge', 'Le défi')}</div><h2 style="font-size:clamp(1.6rem,3vw,2.2rem);margin-bottom:16px">${t('What the business needed', 'Le besoin de l’entreprise')}</h2><p style="margin-bottom:26px">${p.challenge[lang]}</p>
<h3 style="font-size:1.05rem;margin-bottom:12px">${t('Objectives', 'Objectifs')}</h3>${ticks(p.objectives[lang])}
<h3 style="font-size:1.05rem;margin:28px 0 12px">${t('What we delivered', 'Ce que nous avons livré')}</h3>${ticks(p.features[lang])}
</div><div>
<div class="phone-shot"><img src="/assets/work/${p.shot}-mobile.webp" alt="${t('Mobile view of', 'Version mobile de')} ${p.name}" width="520" height="1126" loading="lazy" decoding="async"></div>
</div></div>`, { cls: 'tight' })
        + section(`<div class="grid-2">
<div class="box"><h3>${t('Technical approach', 'Approche technique')}</h3><p style="font-size:.9rem">${t('A hand-built, responsive front end designed mobile-first, with lightweight forms for enquiries, deployed on Vercel’s global hosting platform.', 'Une interface développée sur mesure, responsive et pensée d’abord pour le mobile, avec des formulaires légers pour les demandes, déployée sur la plateforme d’hébergement mondiale Vercel.')}</p></div>
<div class="box"><h3>${t('Results', 'Résultats')}</h3><p style="font-size:.9rem">${t('We have not published outcome data for this project. When a client shares verified results and agrees to their publication, we add them here.', 'Aucun résultat chiffré n’est publié pour ce projet. Lorsqu’un client partage des résultats vérifiés et accepte leur publication, nous les ajoutons ici.')}</p></div>
</div>`, { alt: true, cls: 'tight' })
        + ctaBlock({ label: t('Similar project?', 'Projet similaire ?'), h2: t('Let’s talk about your website.', 'Parlons de votre site web.'), p: t('We start by understanding your business and customers, then propose a clear scope.', 'Nous commençons par comprendre votre activité et vos clients, puis nous proposons un périmètre clair.'),
          primary: btn(url('book', lang), UI[lang].cta, { track: 'Discovery CTA', trackLabel: 'case-' + p.slug }), secondary: btn(url('svc-webmobile', lang), t('Web & mobile development', 'Développement web et mobile'), { kind: 'secondary' }) }),
    };
  },
}));

export const WORK_PAGES = [workIndex, ...caseStudies];
