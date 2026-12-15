import { url, ORIGIN } from '../routes.mjs';
import { btn, section, title, ctaBlock, faq, ICON, ARROW } from '../ui.mjs';
import { UI, SITE } from './common.mjs';
import { SECTORS, MORE_SECTORS, sectorCard, moreCard } from './solutions.mjs';
import { SERVICES, svcCard, AI_TRANSFORMATION_CARD } from './services.mjs';
import { PROJECTS, workCard } from './work.mjs';
import { ARTICLES, articleCard } from './insights.mjs';
import { skalenVisual, skalenText } from './products.mjs';

export const home = {
  key: 'home', section: 'home',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
    const marquee = lang === 'en'
      ? ['Product-minded engineering', 'Responsible AI', 'Security-conscious', 'Full-stack', 'Automation', 'English & French', 'Built to scale', 'Human + AI']
      : ['Ingénierie orientée produit', 'IA responsable', 'Sécurité intégrée', 'Full-stack', 'Automatisation', 'Français et anglais', 'Pensé pour durer', 'Humain + IA'];
    const mq = (hidden) => `<div class="marquee-set"${hidden ? ' aria-hidden="true"' : ''}>${marquee.map(m => `<div class="marquee-item"><span class="marquee-dot"></span>${m}</div>`).join('')}</div>`;
    const challenges = lang === 'en' ? [
      ['Repetitive administrative work', 'Hours lost to copying data, chasing paperwork and re-entering the same information.', 'svc-automation', 'Business automation'],
      ['Fragmented business information', 'Customer, finance and operations data scattered across spreadsheets, inboxes and paper.', 'svc-software', 'Software engineering'],
      ['Inefficient manual workflows', 'Approvals, bookings and requests that depend on someone remembering to follow up.', 'svc-automation', 'Workflow automation'],
      ['Limited digital visibility', 'Customers struggle to find you, understand your offer or contact you online.', 'svc-webmobile', 'Web & mobile'],
      ['Outdated, disconnected systems', 'Tools that don’t talk to each other, so your team becomes the integration.', 'svc-software', 'Integrations'],
      ['Unsure how to adopt AI', 'Interest in AI, but no clear view of where it would help, or what the risks are.', 'ai-transformation', 'AI Transformation'],
      ['Security & privacy concerns', 'Uncertainty about how customer and business data is protected as you digitise.', 'svc-security', 'Digital trust'],
      ['Operations that don’t scale', 'Processes that worked for ten customers begin to break at a hundred.', 'svc-consulting', 'Technology consulting'],
    ] : [
      ['Des tâches administratives répétitives', 'Des heures perdues à recopier des données, relancer des documents et ressaisir les mêmes informations.', 'svc-automation', 'Automatisation'],
      ['Une information dispersée', 'Données clients, financières et opérationnelles éparpillées entre tableurs, messageries et papier.', 'svc-software', 'Ingénierie logicielle'],
      ['Des processus manuels inefficaces', 'Validations, réservations et demandes qui dépendent de la mémoire de quelqu’un.', 'svc-automation', 'Automatisation des processus'],
      ['Une faible visibilité numérique', 'Vos clients peinent à vous trouver, comprendre votre offre ou vous contacter en ligne.', 'svc-webmobile', 'Web et mobile'],
      ['Des systèmes dépassés et cloisonnés', 'Des outils qui ne communiquent pas : votre équipe devient la passerelle.', 'svc-software', 'Intégrations'],
      ['L’IA, mais par où commencer ?', 'Un intérêt pour l’IA, sans vision claire de ce qu’elle apporterait ni des risques.', 'ai-transformation', 'Transformation IA'],
      ['Sécurité et confidentialité', 'Une incertitude sur la protection des données clients et internes à mesure que vous numérisez.', 'svc-security', 'Confiance numérique'],
      ['Une activité qui peine à grandir', 'Des processus qui fonctionnaient pour dix clients commencent à céder à cent.', 'svc-consulting', 'Conseil technologique'],
    ];
    const how = lang === 'en' ? [
      ['Discover', 'A free conversation about your organisation, goals and constraints.', 'Whether to go further', 'Decision'],
      ['Diagnose', 'We analyse the problem, the people involved and your existing systems.', 'Written findings and options', 'Deliverable'],
      ['Design & validate', 'Designs, prototypes or architecture reviewed with you before building.', 'Validated design and scoped proposal', 'Deliverable'],
      ['Build & integrate', 'Development in increments you can see, test and comment on.', 'Working software at each checkpoint', 'Deliverable'],
      ['Deploy & enable', 'Launch, data migration where needed, documentation and training.', 'A live system your team can use', 'Deliverable'],
      ['Monitor & improve', 'Optional ongoing support to keep things reliable and evolving.', 'Improvements prioritised with you', 'Under a separate agreement'],
    ] : [
      ['Découvrir', 'Un échange gratuit sur votre organisation, vos objectifs et vos contraintes.', 'Faut-il aller plus loin ?', 'Décision'],
      ['Diagnostiquer', 'Nous analysons le problème, les personnes concernées et vos systèmes existants.', 'Constats et options par écrit', 'Livrable'],
      ['Concevoir et valider', 'Maquettes, prototypes ou architecture validés avec vous avant de développer.', 'Conception validée et proposition cadrée', 'Livrable'],
      ['Développer et intégrer', 'Un développement par étapes que vous pouvez voir, tester et commenter.', 'Un logiciel fonctionnel à chaque jalon', 'Livrable'],
      ['Déployer et accompagner', 'Mise en ligne, migration des données si nécessaire, documentation et formation.', 'Un système en service, utilisable par votre équipe', 'Livrable'],
      ['Suivre et améliorer', 'Un accompagnement continu facultatif pour garder un système fiable et évolutif.', 'Des évolutions priorisées avec vous', 'Contrat distinct'],
    ];
    const why = lang === 'en' ? [
      ['spark', 'Product-minded engineering', 'We build our own products, so we think about users and outcomes, not just deliverables.'],
      ['chat', 'Business-first thinking', 'We start from your problem and recommend the simplest solution that works, even if it is not custom software.'],
      ['ai', 'Responsible AI adoption', 'AI with defined limits, human oversight and measured pilots, never hype.'],
      ['shield', 'Security-conscious development', 'Access control, data protection and secure integrations are part of every build.'],
      ['layers', 'Custom solutions', 'Designed around how your organisation actually works, in English or French.'],
      ['doc', 'Transparent scoping', 'Written scopes, clear exclusions and decisions at each stage. No hidden surprises.'],
      ['repeat', 'Long-term support', 'Optional support agreements after launch, so your systems keep improving.'],
    ] : [
      ['spark', 'Une ingénierie orientée produit', 'Nous développons nos propres produits : nous pensons utilisateurs et résultats, pas seulement livrables.'],
      ['chat', 'Le métier avant la technique', 'Nous partons de votre problème et recommandons la solution la plus simple qui fonctionne, même si ce n’est pas du sur-mesure.'],
      ['ai', 'Une adoption responsable de l’IA', 'Une IA aux limites définies, sous supervision humaine, testée par des pilotes mesurés. Jamais d’effet de mode.'],
      ['shield', 'Un développement soucieux de la sécurité', 'Contrôle d’accès, protection des données et intégrations sécurisées font partie de chaque projet.'],
      ['layers', 'Des solutions sur mesure', 'Conçues selon le fonctionnement réel de votre organisation, en français ou en anglais.'],
      ['doc', 'Un cadrage transparent', 'Des périmètres écrits, des exclusions claires et une décision à chaque étape. Pas de mauvaise surprise.'],
      ['repeat', 'Un accompagnement dans la durée', 'Des contrats de suivi facultatifs après le lancement, pour faire évoluer vos systèmes.'],
    ];
    const featured = ['spray-artists-leicester', 'miss-b-catering', 'jc-motor'].map(s => PROJECTS.find(p => p.slug === s && p.published)).filter(Boolean);
    const sk = skalenText(lang);
    const aiMini = lang === 'en'
      ? [['Discovery', 'Understand goals and processes.'], ['Diagnostic', 'Prioritise realistic use cases.'], ['Pilot', 'Test one problem, measure results.'], ['Implementation', 'Integrate with safeguards and training.'], ['Support', 'Monitor, improve, expand.']]
      : [['Découverte', 'Comprendre objectifs et processus.'], ['Diagnostic', 'Prioriser des cas d’usage réalistes.'], ['Pilote', 'Tester un problème, mesurer les résultats.'], ['Mise en œuvre', 'Intégrer avec garde-fous et formation.'], ['Suivi', 'Superviser, améliorer, étendre.']];
    return {
      loader: true,
      title: t('Orvexa Labs — Software, AI & Automation for Growing Organisations', 'Orvexa Labs — logiciel, IA et automatisation pour les organisations'),
      ogTitle: t('Orvexa Labs — We build what’s next in technology', 'Orvexa Labs — Nous construisons l’avenir de la technologie'),
      desc: t('Orvexa Labs designs software, integrates AI and automates business operations, helping organisations turn complex challenges into reliable digital solutions. English & French.', 'Orvexa Labs conçoit des logiciels, intègre l’intelligence artificielle et automatise les processus pour aider les organisations à travailler plus efficacement. En français et en anglais.'),
      schema: [
        { '@context': 'https://schema.org', '@type': 'Organization', name: 'Orvexa Labs', url: ORIGIN, logo: ORIGIN + '/assets/apple-touch-icon.png', email: SITE.email, description: t('Technology company designing software, integrating AI and automating business operations, and building its own digital products.', 'Entreprise technologique qui conçoit des logiciels, intègre l’IA, automatise les processus et développe ses propres produits numériques.'), knowsLanguage: ['en', 'fr'], contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, availableLanguage: ['English', 'French'] }] },
        { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Orvexa Labs', url: ORIGIN + url('home', lang), inLanguage: lang },
      ],
      body: `
<section class="hero">
<canvas id="hero-orbit" class="hero-orbit" aria-hidden="true"></canvas>
<div class="hero-glow"></div>
<div class="container"><div class="hero-content">
<div class="hero-badge">${t('Software · AI · Automation · Products', 'Logiciel · IA · Automatisation · Produits')}</div>
<h1 class="hero-title" data-split>${t(
  'We build what’s next<br>in <span class="rotor-wrap"><span class="rotor" id="rotor" data-words="technology,software,AI,automation"><span class="rotor-word grad-text">technology</span></span>.</span>',
  'Nous construisons l’avenir<br><span class="rotor-wrap"><span class="rotor" id="rotor" data-words="du numérique,du logiciel,de l’IA"><span class="rotor-word grad-text">du numérique</span></span>.</span>')}</h1>
<p class="hero-sub" style="max-width:640px">${t('We design software, integrate AI and automate business operations, helping organisations turn complex challenges into reliable digital solutions.', 'Nous concevons des logiciels, intégrons l’intelligence artificielle et automatisons les processus pour aider les organisations à travailler plus efficacement.')}</p>
<div class="hero-ctas">
<a href="${url('book', lang)}" class="btn-liquid" data-track="Discovery CTA" data-track-label="hero">${UI[lang].cta} ${ARROW}</a>
<a href="${url('solutions', lang)}" class="btn btn-secondary">${t('Explore Our Solutions', 'Découvrir nos solutions')}</a>
<a href="${url('work', lang)}" class="btn-ghost">${t('See our work →', 'Voir nos réalisations →')}</a>
</div>
<div class="marquee-wrap"><div class="marquee-track">${mq(false)}${mq(true)}</div></div>
</div></div></section>

${section(title({ label: t('Where we help', 'Où nous intervenons'), h2: t('Technology starts with a business problem.', 'La technologie commence par un problème métier.'), p: t('Most organisations don’t need more technology. They need the right technology aimed at the right problem. These are the challenges we hear most often.', 'La plupart des organisations n’ont pas besoin de plus de technologie, mais de la bonne technologie appliquée au bon problème. Voici les difficultés que nous rencontrons le plus souvent.') })
  + `<div class="challenge-grid">${challenges.map(([h, p, k, l]) => `<a class="challenge" href="${url(k, lang)}"><h3>${h}</h3><p>${p}</p><span class="go">${l}</span></a>`).join('')}</div>`, { cls: '', aria: '' })}

${section(title({ label: t('Solutions', 'Solutions'), h2: t('Solutions shaped around your sector.', 'Des solutions adaptées à votre secteur.'), p: t('Every sector has its own bottlenecks. These are areas where we can assess your situation and design a suitable solution, not off-the-shelf packages.', 'Chaque secteur a ses propres blocages. Voici des domaines où nous pouvons analyser votre situation et concevoir une solution adaptée, pas une offre standard.') })
  + `<div class="sector-grid">${SECTORS.map(s => sectorCard(s, lang)).join('')}${MORE_SECTORS.map(s => moreCard(s, lang)).join('')}</div>`, { alt: true })}

${section(title({ label: t('What we do', 'Ce que nous faisons'), h2: t('Services built around outcomes.', 'Des services orientés résultats.'), p: t('From a first website to AI-enabled operations, we design, build, integrate, secure and improve technology with you.', 'Du premier site web à des opérations augmentées par l’IA, nous concevons, développons, intégrons, sécurisons et améliorons la technologie avec vous.') })
  + `<div class="svc-grid">${[...SERVICES, AI_TRANSFORMATION_CARD].slice(0, 6).map(s => svcCard(s, lang)).join('')}</div><div style="margin-top:34px;text-align:center">${btn(url('services', lang), t('See all services', 'Voir tous les services'), { kind: 'secondary' })}</div>`)}

${section(title({ label: t('Selected work', 'Réalisations'), h2: t('Work we can show you.', 'Des réalisations concrètes.'), p: t('Websites we have designed and built for businesses. Each project is labelled, and we never present a demonstration as a client engagement.', 'Des sites conçus et développés pour des entreprises. Chaque projet est étiqueté, et nous ne présentons jamais une démonstration comme un projet client.') })
  + `<div class="work-grid">${featured.map(p => workCard(p, lang)).join('')}</div><div style="margin-top:34px;text-align:center">${btn(url('work', lang), t('View all work', 'Voir toutes les réalisations'), { kind: 'secondary' })}</div>`, { alt: true })}

${section(title({ label: t('How we work', 'Notre méthode'), h2: t('We understand the problem before we recommend technology.', 'Comprendre le problème avant de recommander une technologie.'), p: t('Each stage has a clear output, and you decide whether to continue before every major commitment.', 'Chaque étape produit un résultat clair, et vous décidez de poursuivre avant chaque engagement important.') })
  + `<div class="stages">${how.map((s, i) => `<div class="stage"><div class="n">${String(i + 1).padStart(2, '0')}</div><h3>${s[0]}</h3><p>${s[1]}</p><div class="out"><b>${s[3]}</b>${s[2]}</div></div>`).join('')}</div>`)}

${section(`<div class="split" style="align-items:end;margin-bottom:34px"><div><div class="section-label">Orvexa AI Transformation</div><h2 style="font-size:clamp(1.8rem,3.4vw,2.8rem);margin-bottom:16px">${t('Adopt AI with a plan, not a leap of faith.', 'Adopter l’IA avec méthode, pas à l’aveugle.')}</h2><p style="margin-bottom:26px">${t('We help organisations understand where AI can genuinely help, test it on one real problem with agreed success measures, and adopt it responsibly with human oversight.', 'Nous aidons les organisations à comprendre où l’IA peut réellement aider, à la tester sur un problème réel avec des critères de succès convenus, puis à l’adopter de façon responsable, sous supervision humaine.')}</p>${btn(url('ai-transformation', lang), t('Explore AI Transformation', 'Découvrir la Transformation IA'), { track: 'AI Transformation CTA' })}</div><div></div></div>
<div class="tl-mini">${aiMini.map(([h, p], i) => `<div><b>0${i + 1}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`, { alt: true })}

${section(title({ label: t('Our products', 'Nos produits'), h2: t('We also build our own technology.', 'Nous développons aussi nos propres technologies.') })
  + `<div class="product-feature" style="margin-top:0"><div><div class="product-badge">${t('Orvexa Labs product', 'Produit Orvexa Labs')}</div><h3 class="sk-title"><img src="/assets/skalen-wordmark.png" alt="Skalen" width="1179" height="228"></h3><div class="product-status">${sk.status}</div><p>${sk.purpose}</p><div class="product-feature-list">${sk.benefits.map(b => `<div class="product-feature-item">${b}</div>`).join('')}</div>${btn(url('products', lang), t('About Skalen', 'Découvrir Skalen'), { kind: 'secondary' })}</div>${skalenVisual(lang)}</div>`)}

${section(`<div class="why-us-layout"><div><div class="section-label">${t('Why Orvexa', 'Pourquoi Orvexa')}</div><h2>${t('We don’t chase technology.<br>We make it useful.', 'Nous ne courons pas après la technologie.<br>Nous la rendons utile.')}</h2><p style="margin:16px 0 30px">${t('A small, focused team that is honest about what it can deliver, and careful about how it builds.', 'Une équipe resserrée, honnête sur ce qu’elle peut livrer et exigeante dans sa façon de construire.')}</p>${btn(url('about', lang), t('About Orvexa Labs →', 'À propos d’Orvexa Labs →'), { kind: 'ghost' })}</div>
<div class="why-grid">${why.map(([i, h, p]) => `<div class="why-item"><div class="why-icon">${ICON[i]}</div><div><h4>${h}</h4><p style="font-size:.84rem">${p}</p></div></div>`).join('')}</div></div>`, { alt: true })}

${section(title({ label: t('Insights', 'Analyses'), h2: t('Practical thinking for decision-makers.', 'Des analyses utiles aux décideurs.') }) + `<div class="blog-grid">${['evaluate-proposal', 'first-ai-automation', 'workflows'].map(id => articleCard(ARTICLES.find(a => a.id === id), lang)).join('')}</div><div style="margin-top:34px;text-align:center">${btn(url('insights', lang), t('All insights', 'Toutes les analyses'), { kind: 'secondary' })}</div>`)}

${section(title({ label: 'FAQ', h2: t('Common questions.', 'Questions fréquentes.'), center: true }) + faq(lang === 'en' ? [
  ['What does Orvexa Labs do?', 'We are a technology company. We help organisations design, build, integrate, secure and improve technology — websites, apps, business software, AI and automation — and we develop our own digital products.'],
  ['What if I don’t know what technology I need?', 'That is normal, and exactly what the free discovery call is for. We start with your problem and help you work out whether the answer is a website, an app, AI, automation, a configuration of existing tools, or something else.'],
  ['How much does a project cost?', `It depends on scope, complexity, integrations, data, security requirements and timeline, so we don’t publish a price list. You receive a written proposal before any commitment. <a href="${url('engagement', lang)}">See how engagements work</a>.`],
  ['Who owns what you build?', 'Ownership and licensing arrangements are defined in each project agreement, distinguishing client-specific deliverables, pre-existing technology, reusable components and third-party software licences.'],
  ['Do you work in French and with organisations in Cameroon?', 'Yes. We work in English and French, remotely, with organisations in Cameroon and internationally.'],
  ['Do you offer support after launch?', 'Yes, through an optional support agreement covering maintenance, monitoring and improvements, defined separately from the project.'],
  ['Is Skalen available?', 'Not yet. Skalen is our own digital wellbeing product and is currently in development.'],
] : [
  ['Que fait Orvexa Labs ?', 'Nous sommes une entreprise technologique. Nous aidons les organisations à concevoir, développer, intégrer, sécuriser et améliorer leur technologie (sites, applications, logiciels métier, IA et automatisation) et nous développons nos propres produits numériques.'],
  ['Et si je ne sais pas de quelle technologie j’ai besoin ?', 'C’est normal, et c’est justement l’objet de l’appel découverte gratuit. Nous partons de votre problème pour déterminer si la réponse est un site, une application, de l’IA, de l’automatisation, un meilleur paramétrage de vos outils, ou autre chose.'],
  ['Combien coûte un projet ?', `Cela dépend du périmètre, de la complexité, des intégrations, des données, des exigences de sécurité et des délais : nous ne publions donc pas de grille tarifaire. Vous recevez une proposition écrite avant tout engagement. <a href="${url('engagement', lang)}">Voir nos modèles d’engagement</a>.`],
  ['À qui appartient ce que vous développez ?', 'Les modalités de propriété et de licence sont définies dans chaque contrat, en distinguant les livrables spécifiques au client, les technologies préexistantes, les composants réutilisables et les licences de logiciels tiers.'],
  ['Travaillez-vous en français et avec des organisations au Cameroun ?', 'Oui. Nous travaillons en français et en anglais, à distance, avec des organisations au Cameroun et à l’international.'],
  ['Proposez-vous un accompagnement après le lancement ?', 'Oui, via un contrat de suivi facultatif couvrant maintenance, supervision et évolutions, distinct du projet.'],
  ['Skalen est-il disponible ?', 'Pas encore. Skalen est notre propre produit de bien-être numérique, actuellement en développement.'],
]), { narrow: true })}

${ctaBlock({ label: t('Let’s work together', 'Travaillons ensemble'), h2: t('Tell us what’s slowing<br><span class="grad-text">your business down.</span>', 'Dites-nous ce qui<br><span class="grad-text">freine votre activité.</span>'), p: t('Whether you need a new digital platform, smarter workflows or a practical AI strategy, let’s identify the right next step.', 'Nouvelle plateforme numérique, processus plus intelligents ou stratégie IA concrète : identifions ensemble la bonne prochaine étape.'),
  primary: btn(url('book', lang), UI[lang].cta, { track: 'Discovery CTA', trackLabel: 'home-final' }), secondary: btn(url('contact', lang), UI[lang].enquiry, { kind: 'secondary', track: 'Enquiry CTA', trackLabel: 'home-final' }) })}`,
    };
  },
};
