import { url, ORIGIN } from '../routes.mjs';
import { faq, orbit, ARROW, ARROW_NE, ARROW_DOWN } from '../ui.mjs';
import { UI, SITE } from './common.mjs';
import { SECTORS, MORE_SECTORS } from './solutions.mjs';
import { PROJECTS, CLASS } from './work.mjs';
import { ARTICLES, articleCard } from './insights.mjs';
import { skalenTrio, skalenText } from './products.mjs';

// One line per published project shown on the homepage: what a visitor can do on the site we
// delivered. No results are claimed; the full entry lives in work.mjs.
const FEATURED = {
  'spray-artists-leicester': { en: 'Drivers can compare before and after photos, then request a quote by phone, WhatsApp or form.', fr: 'Les automobilistes peuvent comparer les photos avant et après réparation, puis demander un devis par téléphone, par WhatsApp ou via le formulaire.' },
  'miss-b-catering': { en: 'Guests filter the menu by cuisine, compare the packages, then send an enquiry for their event.', fr: 'Les clients filtrent le menu par cuisine, comparent les formules, puis envoient une demande pour leur événement.' },
  'jc-motor': { en: 'Drivers find the service they need, then send a booking request or call the garage.', fr: 'Les automobilistes trouvent la prestation qu’il leur faut, puis envoient une demande de rendez-vous ou appellent le garage.' },
};

// Six services, each with what it simplifies and one everyday situation (fictional): the steps
// it takes today, the steps it takes afterwards, and who stays in charge.
const CAPS = [
  { key: 'svc-software', name: { en: 'Business software', fr: 'Logiciels métier' },
    en: { what: 'Customers, quotes and orders', h: 'Find any customer’s details in one place', when: 'A customer calls about their quote.',
      now: ['Look for the right spreadsheet', 'Search through old emails', 'Ask a colleague, call back later'],
      then: ['Open the customer’s record', 'See their quotes and orders', 'Answer during the call'],
      note: 'The whole team works from the same record.', go: 'Explore software engineering' },
    fr: { what: 'Clients, devis et commandes', h: 'Retrouver un client au même endroit', when: 'Un client appelle au sujet de son devis.',
      now: ['Chercher le bon tableur', 'Fouiller dans les anciens e-mails', 'Demander à un collègue, puis rappeler'],
      then: ['Ouvrir la fiche du client', 'Voir ses devis et ses commandes', 'Répondre pendant l’appel'],
      note: 'Toute l’équipe travaille sur la même fiche.', go: 'Découvrir l’ingénierie logicielle' } },
  { key: 'svc-webmobile', name: { en: 'Web & mobile', fr: 'Web et mobile' },
    en: { what: 'Bookings and customer requests', h: 'Let customers book from their phone', when: 'A customer wants an appointment on Thursday.',
      now: ['They call, but the line is busy', 'You call them back later', 'You write the time down by hand'],
      then: ['They choose a service and a time', 'You receive their request', 'You confirm the appointment'],
      note: 'Your team always has the final say.', go: 'Explore web & mobile' },
    fr: { what: 'Rendez-vous et demandes clients', h: 'Laisser vos clients réserver sur mobile', when: 'Un client veut un rendez-vous jeudi.',
      now: ['Il appelle, mais la ligne est occupée', 'Vous le rappelez plus tard', 'Vous notez l’heure à la main'],
      then: ['Il choisit une prestation et une heure', 'Vous recevez sa demande', 'Vous confirmez le rendez-vous'],
      note: 'Votre équipe garde toujours le dernier mot.', go: 'Découvrir le web et le mobile' } },
  { key: 'svc-ai', name: { en: 'AI integration', fr: 'Intégration de l’IA' },
    en: { what: 'Reading and retyping documents', h: 'Stop retyping documents', when: 'A supplier sends you a quote as a PDF.',
      now: ['Open the PDF', 'Look for the total and the date', 'Type everything in again'],
      then: ['AI reads the PDF', 'It fills in the total and the date', 'You check, then approve'],
      note: 'Nothing is saved until a person has checked it.', go: 'Explore AI integration' },
    fr: { what: 'Lecture et saisie de documents', h: 'Ne plus ressaisir vos documents', when: 'Un fournisseur vous envoie un devis en PDF.',
      now: ['Ouvrir le PDF', 'Chercher le total et la date', 'Tout retaper à la main'],
      then: ['L’IA lit le PDF', 'Elle remplit le total et la date', 'Vous vérifiez, puis validez'],
      note: 'Rien n’est enregistré sans la vérification d’une personne.', go: 'Découvrir l’intégration de l’IA' } },
  { key: 'svc-automation', name: { en: 'Automation', fr: 'Automatisation' },
    en: { what: 'Repetitive daily tasks', h: 'Send each request to the right person', when: 'Someone fills in the form on your website.',
      now: ['Read every message', 'Work out who should handle it', 'Forward it by hand'],
      then: ['The request is sorted on arrival', 'The right person receives it', 'You see who is handling it'],
      note: 'You set the rules. Unusual requests wait for a person.', go: 'Explore business automation' },
    fr: { what: 'Tâches répétitives du quotidien', h: 'Envoyer chaque demande à la bonne personne', when: 'Quelqu’un remplit le formulaire de votre site.',
      now: ['Lire chaque message', 'Chercher qui doit s’en occuper', 'Le transférer à la main'],
      then: ['La demande est triée à son arrivée', 'La bonne personne la reçoit', 'Vous voyez qui s’en occupe'],
      note: 'Vous fixez les règles. Les cas inhabituels attendent une personne.', go: 'Découvrir l’automatisation' } },
  { key: 'svc-consulting', name: { en: 'Technology consulting', fr: 'Conseil technologique' },
    en: { what: 'Choosing the right tools', h: 'Choose the right tool without guessing', when: 'You are hesitating between three software products.',
      now: ['Sit through three sales demos', 'Compare little more than the price', 'Choose, and hope it fits'],
      then: ['We list what you really need', 'We compare the options in writing', 'You decide, knowing the trade-offs'],
      note: 'Sometimes the best answer is to keep what you have.', go: 'Explore technology consulting' },
    fr: { what: 'Choix des bons outils', h: 'Choisir le bon outil sans deviner', when: 'Vous hésitez entre trois logiciels.',
      now: ['Assister à trois démonstrations', 'Comparer surtout les prix', 'Choisir en espérant que ça convienne'],
      then: ['Nous listons vos vrais besoins', 'Nous comparons les options par écrit', 'Vous décidez en connaissance de cause'],
      note: 'Parfois, le mieux est de garder ce que vous avez.', go: 'Découvrir le conseil technologique' } },
  { key: 'svc-security', name: { en: 'Cybersecurity', fr: 'Cybersécurité' },
    en: { what: 'Access and passwords', h: 'Control who can open what', when: 'An employee leaves your company.',
      now: ['They still know the shared password', 'Nobody is sure what they can open', 'Their old accounts stay active'],
      then: ['Each person has their own access', 'You see who can open what', 'You close their access in one place'],
      note: 'Everyone can open only what their work requires.', go: 'Explore cybersecurity' },
    fr: { what: 'Accès et mots de passe', h: 'Contrôler qui peut ouvrir quoi', when: 'Un employé quitte votre entreprise.',
      now: ['Il connaît encore le mot de passe commun', 'Personne ne sait à quoi il a accès', 'Ses anciens comptes restent actifs'],
      then: ['Chaque personne a son propre accès', 'Vous voyez qui peut ouvrir quoi', 'Vous fermez ses accès au même endroit'],
      note: 'Chacun n’ouvre que ce dont il a besoin pour travailler.', go: 'Découvrir la cybersécurité' } },
];

const SL = '<span class="sl">/</span>';
const n2 = i => String(i).padStart(2, '0');
const icon = (cls, d) => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const CROSS = icon('ex-x', 'M7 7l10 10M17 7L7 17'), TICK = icon('ex-ok', 'M5 12.5l4.5 4.5L19 7.5'), CURVE = icon('ex-to', 'M4 12h16M14 6l6 6-6 6');

export const home = {
  key: 'home', section: 'home',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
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

    const live = PROJECTS.filter(p => p.published);
    const featured = Object.keys(FEATURED).map(s => live.find(p => p.slug === s)).filter(Boolean);
    const [lead, ...others] = featured;
    const kind = p => p.classification === 'client' ? t('Client project', 'Projet client') : CLASS[p.classification][lang];
    const trade = p => p.sector[lang].split('·')[0].trim();
    const country = p => p.place[lang].split(',').pop().trim();
    const shot = (p, lazy) => `<picture><source media="(max-width:699px)" srcset="/assets/work/${p.shot}-mobile.webp" width="520" height="1125"><img src="/assets/work/${p.shot}-desktop.webp" alt="${t('Homepage of the', 'Page d’accueil du site')} ${p.name}${t(' website', '')}" width="1200" height="750"${lazy ? ' loading="lazy"' : ''} decoding="async"></picture>`;
    const caption = p => `<p class="shot-cap"><span>${trade(p)}${SL}${country(p)}</span><span>${t('Website', 'Site web')}</span></p>`;
    const caseLink = p => `<a class="hx-link" href="${url('case-' + p.slug, lang)}">${t('View the case study', 'Voir l’étude de cas')}<span class="visually-hidden"> ${p.name}</span>${ARROW_NE}</a>`;
    const steps = (cls, label, list, icon) => `<div class="ex-side ${cls}"><p class="ex-ref">${label}</p><ul>${list.map(s => `<li>${icon}<span>${s}</span></li>`).join('')}</ul></div>`;
    const cap = (c, i) => { const x = c[lang], on = i === 0; return `<li class="cap${on ? ' is-on' : ''}">
<h3 class="cap-h"><a class="cap-row" href="${url(c.key, lang)}"><span class="cap-n" aria-hidden="true">${n2(i + 1)}</span><span class="cap-t">${c.name[lang]}<small>${x.what}</small></span>${ARROW}</a></h3>
<div class="cap-panel" id="cap-${i + 1}">
<p class="ex-kind">${t('Illustrative example', 'Exemple fictif')}</p>
<p class="ex-h">${x.h}</p>
<p class="ex-when">${x.when}</p>
<div class="ex">
${steps('ex-now', t('Today', 'Aujourd’hui'), x.now, CROSS)}
${CURVE}
${steps('ex-then', t('With Orvexa', 'Avec Orvexa'), x.then, TICK)}
</div>
<p class="ex-note">${x.note}</p>
<a class="ex-go" href="${url(c.key, lang)}">${x.go}${ARROW_NE}</a>
</div></li>`; };
    const pilot = lang === 'en' ? [
      ['AI prepares', 'A draft reply to each quote request, using your own price list.'],
      ['A person decides', 'Someone on your team corrects it, approves it or rejects it before anything is sent.'],
      ['You measure', 'Average reply time before the pilot and during four weeks of use. If the difference does not justify the cost, we stop there.'],
    ] : [
      ['L’IA prépare', 'Un brouillon de réponse à chaque demande de devis, à partir de vos propres tarifs.'],
      ['Une personne décide', 'Un membre de votre équipe corrige, valide ou refuse avant tout envoi.'],
      ['Vous mesurez', 'Le délai moyen de réponse, avant le pilote puis pendant quatre semaines d’utilisation. Si l’écart ne justifie pas le coût, on s’arrête là.'],
    ];
    const terms = lang === 'en' ? [
      ['Who owns the work', 'Ownership and licences are written into each project agreement, deliverable by deliverable.'],
      ['What happens after launch', 'An optional support agreement covers maintenance, monitoring and improvements.'],
      ['In English or in French', 'We work in both languages, remotely, with organisations in Cameroon and internationally.'],
      ['What you sign', 'A written scope with its exclusions, and a decision at each stage. Sometimes the simplest answer is not custom software, and we will say so.'],
    ] : [
      ['À qui appartient le travail', 'La propriété et les licences sont définies dans chaque contrat, livrable par livrable.'],
      ['Après le lancement', 'Un contrat de suivi facultatif couvre la maintenance, la supervision et les évolutions.'],
      ['En français ou en anglais', 'Nous travaillons dans les deux langues, à distance, avec des organisations au Cameroun et à l’international.'],
      ['Ce que vous signez', 'Un périmètre écrit avec ses exclusions, et une décision à chaque étape. Parfois, la réponse la plus simple n’est pas du sur-mesure, et nous vous le dirons.'],
    ];
    const sk = skalenText(lang);
    return {
      loader: true,
      title: t('Orvexa Labs — Software, AI & Automation for Growing Organisations', 'Orvexa Labs — logiciel, IA et automatisation pour les organisations'),
      ogTitle: t('Orvexa Labs — Software built around how you work', 'Orvexa Labs — Des logiciels qui suivent votre métier'),
      desc: t('Orvexa Labs designs software, integrates AI and automates business operations, helping organisations turn complex challenges into reliable digital solutions. English & French.', 'Orvexa Labs conçoit des logiciels, intègre l’intelligence artificielle et automatise les processus pour aider les organisations à travailler plus efficacement. En français et en anglais.'),
      schema: [
        { '@context': 'https://schema.org', '@type': 'Organization', name: 'Orvexa Labs', url: ORIGIN, logo: ORIGIN + '/assets/apple-touch-icon.png', email: SITE.email, description: t('Technology company designing software, integrating AI and automating business operations, and building its own digital products.', 'Entreprise technologique qui conçoit des logiciels, intègre l’IA, automatise les processus et développe ses propres produits numériques.'), knowsLanguage: ['en', 'fr'], contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, availableLanguage: ['English', 'French'] }] },
        { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Orvexa Labs', url: ORIGIN + url('home', lang), inLanguage: lang },
      ],
      body: `
<section class="hx"><div class="wrap hx-grid">
<div class="hx-copy">
<h1>${t('<span class="ln">Software built</span> <span class="ln">around how</span> <span class="ln">you <span class="nb">work<span class="dot">.</span></span></span>', '<span class="ln">Des logiciels</span> <span class="ln">qui suivent</span> <span class="ln">votre <span class="nb">métier<span class="dot">.</span></span></span>')}</h1>
<p class="hx-lede">${t('We build custom applications, connect your tools and automate repetitive tasks.', 'Nous créons des applications sur mesure, connectons vos outils et automatisons les tâches répétitives.')}</p>
<div class="hx-ctas">
<a class="hx-btn" href="${url('book', lang)}" data-track="Discovery CTA" data-track-label="hero">${t('Discuss your project', 'Parlons de votre projet')}${ARROW_NE}</a>
<a class="hx-jump" href="#selected-work">${t('Explore our work', 'Voir nos réalisations')}${ARROW_DOWN}</a>
</div></div>
${orbit(lang)}
</div></section>

<section class="work" id="selected-work" aria-labelledby="work-lead"><div class="wrap">
<div class="rule"><span class="marker" data-marker></span></div>
<article class="lead">
<div class="lead-copy">
<p class="count"><span>${n2(1)} / ${n2(featured.length)}</span><i aria-hidden="true"></i><span class="count-kind">${kind(lead)}</span></p>
<h2 id="work-lead">${lead.name.replace(/(\S+)$/, '<span class="nb">$1<span class="dot">.</span></span>')}</h2>
<p class="lead-p">${FEATURED[lead.slug][lang]}</p>
${caseLink(lead)}
</div>
<div class="lead-shot">${shot(lead)}${caption(lead)}</div>
</article>
${others.map((p, i) => `<details class="more"><summary><span class="more-n">${n2(i + 2)}</span><h3>${p.name}</h3><span class="more-kind">${trade(p)}</span>${ARROW_NE}</summary>
<div class="more-in"><div><p class="count-kind">${kind(p)}</p><p class="lead-p">${FEATURED[p.slug][lang]}</p>${caseLink(p)}</div><div class="lead-shot">${shot(p, true)}${caption(p)}</div></div></details>`).join('\n')}
<p class="all"><a class="hx-link" href="${url('work', lang)}">${t(`See all ${live.length} client projects`, `Voir les ${live.length} projets clients`)}${ARROW_NE}</a></p>
</div></section>

<section class="caps" aria-labelledby="caps-h"><div class="wrap">
<p class="kick">${t('Services', 'Expertises')}</p>
<h2 id="caps-h" class="big">${t('What would you like to simplify?', 'Que <span class="nb">voulez-vous</span> simplifier ?')}</h2>
<p class="sub">${t('Choose an area to see a typical day, before and after.', 'Choisissez un domaine pour voir une situation courante, avant et après.')}</p>
<ul class="cap-list" data-caps>${CAPS.map(cap).join('')}</ul>
</div></section>

<section class="pilot" aria-labelledby="pilot-h"><div class="wrap">
<div class="duo">
<div><p class="kick">${t('AI Transformation', 'Transformation IA')}</p>
<h2 id="pilot-h">${t('Start with one task. Then decide.', 'Commencez par une tâche. Décidez ensuite.')}</h2>
<p class="sub">${t('We test AI on one real problem, with a success measure agreed in advance and a person in charge of the result.', 'Nous testons l’IA sur un problème réel, avec un critère de réussite fixé à l’avance et une personne responsable du résultat.')}</p>
<a class="hx-link" href="${url('ai-transformation', lang)}" data-track="AI Transformation CTA">${t('See the AI Transformation programme', 'Voir le programme Transformation IA')}${ARROW_NE}</a></div>
<div><p class="kick kick-dim">${t('Example pilot / proposed service, not a delivered project', 'Exemple de pilote / service proposé, pas un projet livré')}</p>
<ol class="steps3">${pilot.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></div>
</div>
<div class="sectors"><h2 class="mid">${t('In your sector', 'Dans votre secteur')}</h2>
<ul>${SECTORS.map(s => `<li><a href="${url(s.key, lang)}">${s.name[lang]}${ARROW_NE}</a></li>`).join('')}${MORE_SECTORS.map(s => `<li><a href="${url('contact', lang)}">${s.name[lang]}<small>${t('Contact us', 'Nous contacter')}</small>${ARROW_NE}</a></li>`).join('')}</ul></div>
</div></section>

<section class="skalen" aria-labelledby="sk-h"><div class="wrap sk-duo">
<div><p class="kick">${t('Orvexa Labs product', 'Produit Orvexa Labs')}</p>
<h2 id="sk-h" class="sk-word"><span class="visually-hidden">Skalen</span></h2>
<p class="sk-status">${sk.status}</p>
<p class="sk-ask">${sk.invite}</p>
<p class="sk-p">${sk.short}</p>
<a class="hx-link" href="${url('products', lang)}">${t('About Skalen', 'Découvrir Skalen')}${ARROW_NE}</a></div>
${skalenTrio(lang)}
</div></section>

<section class="method" aria-labelledby="how-h"><div class="wrap">
<h2 id="how-h">${t('Six steps, and you decide at each one.', 'Six étapes, et vous décidez à chacune.')}</h2>
<ol class="steps">${how.map((s, i) => `<li><span class="more-n" aria-hidden="true">${n2(i + 1)}</span><h3>${s[0]}</h3><p>${s[1]}</p><p class="out"><span>${s[3]}</span>${s[2]}</p></li>`).join('')}</ol>
</div></section>

<section class="terms" aria-labelledby="why-h"><div class="wrap">
<h2 id="why-h" data-fill>${t('We don’t chase technology. We make it useful.', 'Nous ne courons pas après la technologie. Nous la rendons utile.')}</h2>
<dl>${terms.map(([h, p]) => `<div><dt>${h}</dt><dd>${p}</dd></div>`).join('')}</dl>
<p class="links"><a class="hx-link" href="${url('about', lang)}">${t('About Orvexa Labs', 'À propos d’Orvexa Labs')}${ARROW_NE}</a><a class="hx-link" href="${url('engagement', lang)}">${t('How engagements work', 'Nos modèles d’engagement')}${ARROW_NE}</a></p>
</div></section>

<section class="reads" aria-labelledby="reads-h"><div class="wrap">
<div class="reads-top"><h2 id="reads-h" class="mid">${t('Worth reading before a project', 'À lire avant de lancer un projet')}</h2><a class="hx-link" href="${url('insights', lang)}">${t('All insights', 'Toutes les analyses')}${ARROW_NE}</a></div>
<div class="reads-grid">${['evaluate-proposal', 'first-ai-automation', 'workflows'].map(id => articleCard(ARTICLES.find(a => a.id === id), lang)).join('')}</div>
</div></section>

<section class="ask" aria-labelledby="faq-h"><div class="wrap duo">
<h2 id="faq-h">${t('Common questions', 'Questions fréquentes')}</h2>
${faq(lang === 'en' ? [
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
])}
</div></section>

<section class="close" aria-labelledby="close-h"><div class="wrap">
<span class="close-mark" aria-hidden="true"></span>
<h2 id="close-h" data-fill>${t('What problem can we solve together?', 'Quel problème <span class="nb">pouvons-nous</span> résoudre ensemble ?')}</h2>
<div class="hx-ctas"><a class="hx-btn" href="${url('book', lang)}" data-track="Discovery CTA" data-track-label="home-final">${t('Discuss your project', 'Parlons de votre projet')}${ARROW_NE}</a>
<a class="hx-jump" href="${url('contact', lang)}" data-track="Enquiry CTA" data-track-label="home-final">${UI[lang].enquiry}${ARROW_NE}</a></div>
</div></section>`,
    };
  },
};
