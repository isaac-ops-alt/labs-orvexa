import { url, ORIGIN } from '../routes.mjs';
import { btn, pageHero, section, title, ctaBlock, faq, note, ticks, ICON } from '../ui.mjs';
import { UI, SITE } from './common.mjs';

const about = {
  key: 'about', section: 'company',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
    const values = lang === 'en'
      ? [['Excellence', 'Work that is done properly, checked and documented.'], ['Innovation', 'Looking for the best solution, not the easiest one.'], ['Integrity', 'Saying what is true, especially when it is uncomfortable.'], ['Collaboration', 'The best ideas rarely come from one person.'], ['Execution', 'An idea is only worth what gets delivered.']]
      : [['Excellence', 'Un travail bien fait, vérifié et documenté.'], ['Innovation', 'Chercher la meilleure solution, pas la plus facile.'], ['Intégrité', 'Dire ce qui est vrai, surtout quand c’est inconfortable.'], ['Collaboration', 'Les meilleures idées viennent rarement d’une seule personne.'], ['Exécution', 'Une idée ne vaut que ce que l’on en livre.']];
    return {
      title: t('About Orvexa Labs — A Product-Minded Technology Company', 'À propos d’Orvexa Labs — une entreprise technologique tournée vers le produit'),
      desc: t('Orvexa Labs is an emerging technology company with Cameroonian roots and an international outlook, building digital products and helping organisations solve problems with software, AI and automation.', 'Orvexa Labs est une entreprise technologique émergente aux racines camerounaises et à l’ambition internationale, qui développe ses propres produits et aide les organisations avec le logiciel, l’IA et l’automatisation.'),
      schema: [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: t('About Orvexa Labs', 'À propos d’Orvexa Labs'), url: ORIGIN + url('about', lang) }],
      body: pageHero({ crumbs: [[t('Home', 'Accueil'), url('home', lang)], [t('About', 'À propos')]], label: t('About Orvexa Labs', 'À propos d’Orvexa Labs'),
        h1: t('A technology company <span class="grad-text">in the making</span>.', 'Une entreprise technologique <span class="grad-text">en construction</span>.'),
        lede: t('Orvexa Labs is an emerging, product-minded technology company. We help organisations solve real problems with software, AI and automation, and we build our own digital products.', 'Orvexa Labs est une entreprise technologique émergente, tournée vers le produit. Nous aidons les organisations à résoudre de vrais problèmes grâce au logiciel, à l’IA et à l’automatisation, et nous développons nos propres produits numériques.') })
        + section(`<div class="split"><div><div class="section-label">${t('Why we exist', 'Pourquoi nous existons')}</div><h2 style="font-size:clamp(1.7rem,3vw,2.5rem);margin-bottom:18px">${t('Technology should solve problems, not just impress.', 'La technologie doit résoudre des problèmes, pas seulement impressionner.')}</h2>
<p style="margin-bottom:14px">${t('Every day, businesses and institutions lose time and money to manual processes and tools that don’t fit their context. We started Orvexa Labs to build practical, reliable technology for them, and to build our own products with the same care.', 'Chaque jour, entreprises et institutions perdent du temps et de l’argent dans des processus manuels et des outils inadaptés à leur contexte. Nous avons créé Orvexa Labs pour leur apporter une technologie pratique et fiable, et pour développer nos propres produits avec la même exigence.')}</p>
<p>${t('We work in two complementary ways. Our <strong>technology services</strong> help organisations design, build, integrate, secure and improve technology. Our <strong>proprietary products</strong> are where we invest in long-term innovation.', 'Nous travaillons de deux façons complémentaires. Nos <strong>services technologiques</strong> aident les organisations à concevoir, développer, intégrer, sécuriser et améliorer leur technologie. Nos <strong>produits propres</strong> sont notre investissement dans l’innovation de long terme.')}</p></div>
<div class="box accent"><p style="font-family:Syne,sans-serif;font-size:1.3rem;line-height:1.35;color:var(--text);margin-bottom:16px">${t('“Africa should not only consume technology. It should also design it, build it, own it and export it.”', '« L’Afrique ne doit pas seulement consommer la technologie. Elle doit aussi la concevoir, la développer, la posséder et l’exporter. »')}</p><p style="font-size:.86rem">${t('This conviction shapes how we work: with Cameroonian roots and an international outlook, to the standards expected anywhere in the world.', 'Cette conviction guide notre façon de travailler : avec des racines camerounaises et une ambition internationale, selon les standards attendus partout dans le monde.')}</p></div></div>`, { cls: 'tight' })
        + section(`<div class="grid-2">
<div class="box"><div class="section-label" style="margin-bottom:12px">${t('Mission', 'Mission')}</div><p style="font-size:1rem;color:var(--text)">${t('To design useful, secure and durable technology that solves real problems, while growing the talent that builds it.', 'Concevoir des technologies utiles, sécurisées et durables qui résolvent de vrais problèmes, tout en faisant grandir les talents qui les construisent.')}</p></div>
<div class="box"><div class="section-label" style="margin-bottom:12px">${t('Vision', 'Vision')}</div><p style="font-size:1rem;color:var(--text)">${t('To become a recognised technology company in Cameroon, capable of serving and competing in international markets.', 'Devenir une entreprise technologique reconnue au Cameroun, capable de servir les marchés internationaux et d’y être compétitive.')}</p></div>
</div>`, { alt: true, cls: 'tight' })
        + section(title({ label: t('How we engineer', 'Notre façon de concevoir'), h2: t('Our engineering philosophy', 'Notre philosophie d’ingénierie') }) + `<div class="grid-3">
<div class="box"><h3>${t('Understand before building', 'Comprendre avant de construire')}</h3><p style="font-size:.9rem">${t('We do not recommend technology until we understand the business problem and the people it affects.', 'Nous ne recommandons aucune technologie avant d’avoir compris le problème métier et les personnes concernées.')}</p></div>
<div class="box"><h3>${t('Secure and maintainable by default', 'Sûr et maintenable par défaut')}</h3><p style="font-size:.9rem">${t('Security, privacy and documentation are part of the work, not optional extras.', 'Sécurité, confidentialité et documentation font partie du travail, pas des options.')}</p></div>
<div class="box"><h3>${t('Honest about limits', 'Honnêtes sur les limites')}</h3><p style="font-size:.9rem">${t('We say what we can deliver well, and what would need other specialists.', 'Nous disons ce que nous pouvons bien faire, et ce qui demanderait d’autres spécialistes.')}</p></div>
</div>`)
        + section(title({ label: t('Values', 'Valeurs'), h2: t('How we operate', 'Notre façon d’agir') }) + `<div class="grid-3">${values.map(([h, p]) => `<div class="value-item"><h4>${h}</h4><p>${p}</p></div>`).join('')}</div>`, { alt: true })
        + section(`<div class="split"><div><div class="section-label">${t('Where we are today', 'Où nous en sommes')}</div><h2 style="font-size:clamp(1.6rem,3vw,2.2rem);margin-bottom:16px">${t('Ambitious, and clear about our stage.', 'Ambitieux, et lucides sur notre stade de développement.')}</h2>
<p style="margin-bottom:14px">${t('Orvexa Labs is in its structuring phase, ahead of formal incorporation. We have delivered websites for businesses in the United Kingdom and Canada, and we are developing our first product, Skalen. Registration details will be published here once incorporation is complete.', 'Orvexa Labs est en phase de structuration, avant son immatriculation formelle. Nous avons réalisé des sites pour des entreprises au Royaume-Uni et au Canada, et nous développons notre premier produit, Skalen. Les informations d’immatriculation seront publiées ici une fois la démarche achevée.')}</p>
<p>${t('We work remotely, in English and French, with organisations in Cameroon and internationally.', 'Nous travaillons à distance, en français et en anglais, avec des organisations au Cameroun et à l’international.')}</p></div>
<div class="box"><h3>${t('Our approach to partnerships', 'Notre approche des partenariats')}</h3><p style="font-size:.9rem">${t('We prefer long-term relationships built on clear scopes, written agreements and steady delivery. We do not claim partnerships, certifications or awards we do not hold, and we will only name clients who have agreed to it.', 'Nous privilégions les relations durables, fondées sur des périmètres clairs, des accords écrits et une exécution régulière. Nous ne revendiquons aucun partenariat, certification ou distinction que nous ne détenons pas, et ne citons que les clients qui l’ont accepté.')}</p></div></div>`)
        + section(title({ label: t('Leadership', 'Direction'), h2: t('Who leads Orvexa Labs', 'Qui dirige Orvexa Labs') }) + `<div class="founder"><div class="av" aria-hidden="true">IM</div><div><h3>Isaac Mvodo</h3><div class="role">${t('Founder', 'Fondateur')}</div><p>${t('Isaac founded Orvexa Labs to build practical technology that solves real problems. He leads the company’s direction, client relationships and product development.', 'Isaac a fondé Orvexa Labs pour concevoir des technologies pratiques qui résolvent de vrais problèmes. Il pilote l’orientation de l’entreprise, la relation client et le développement des produits.')}</p></div></div>
<p style="font-size:.88rem;margin-top:20px;max-width:640px">${t('We work with a small group of collaborators on specific projects. Team members will be introduced here once their roles and consent to be listed are confirmed.', 'Nous travaillons avec un petit groupe de collaborateurs sur des projets précis. Les membres de l’équipe seront présentés ici une fois leur rôle et leur accord confirmés.')}</p>`, { alt: true })
        + ctaBlock({ h2: t('Let’s build something useful together.', 'Construisons ensemble quelque chose d’utile.'), p: t('Whether you have a project, a problem or simply a question, we would be glad to talk.', 'Que vous ayez un projet, un problème ou simplement une question, nous serons ravis d’échanger.'),
          primary: btn(url('book', lang), UI[lang].cta, { track: 'Discovery CTA', trackLabel: 'about' }), secondary: btn(url('careers', lang), t('Join the team', 'Rejoindre l’équipe'), { kind: 'secondary' }) }),
    };
  },
};

const careers = {
  key: 'careers', section: 'company',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
    const profiles = lang === 'en'
      ? [['code', 'Web & full-stack development'], ['layers', 'Backend engineering'], ['phone', 'Mobile app development'], ['ai', 'AI & automation'], ['shield', 'Cybersecurity'], ['cloud', 'Cloud & DevOps (complementary)']]
      : [['code', 'Développement web et full-stack'], ['layers', 'Ingénierie backend'], ['phone', 'Développement d’applications mobiles'], ['ai', 'IA et automatisation'], ['shield', 'Cybersécurité'], ['cloud', 'Cloud et DevOps (complémentaire)']];
    const culture = lang === 'en' ? ['Excellence', 'Innovation', 'Integrity', 'Collaboration', 'Execution', 'Intellectual curiosity', 'Technical ownership', 'Continuous learning'] : ['Excellence', 'Innovation', 'Intégrité', 'Collaboration', 'Exécution', 'Curiosité intellectuelle', 'Sens des responsabilités techniques', 'Apprentissage continu'];
    const subject = encodeURIComponent(t('Founding technical team — expression of interest', 'Équipe technique fondatrice — manifestation d’intérêt'));
    return {
      title: t('Careers & Technical Collaboration', 'Carrières et collaboration technique'),
      desc: t('Orvexa Labs is assembling a small, complementary founding technical team. Learn how early collaboration works, transparently.', 'Orvexa Labs constitue une petite équipe technique fondatrice et complémentaire. Découvrez, en toute transparence, comment fonctionne la collaboration à ce stade.'),
      body: pageHero({ crumbs: [[t('Home', 'Accueil'), url('home', lang)], [t('Careers', 'Carrières')]], label: t('Careers & collaboration', 'Carrières et collaboration'),
        h1: t('Great technology starts with <span class="grad-text">great people</span>.', 'Les grandes technologies commencent par de <span class="grad-text">grands talents</span>.'),
        lede: t('We are assembling a small, complementary technical team of talented, ambitious and reliable people who want to help build a technology company from its early stages.', 'Nous réunissons une petite équipe technique complémentaire, composée de personnes talentueuses, ambitieuses et fiables, prêtes à contribuer à bâtir une entreprise technologique dès ses débuts.'),
        ctas: btn(`mailto:${SITE.email}?subject=${subject}`, t('Express your interest', 'Manifester votre intérêt'), { track: 'Careers Interest' }) })
        + section(`<div class="split"><div><div class="section-label">${t('Profiles we are interested in', 'Profils recherchés')}</div><div class="grid-2" style="gap:10px">${profiles.map(([i, h]) => `<div class="box" style="display:flex;gap:12px;align-items:center;padding:16px 18px"><span style="width:34px;height:34px;flex:none;border-radius:9px;background:rgba(108,59,255,.14);color:var(--p3);display:grid;place-items:center">${ICON[i].replace('<svg', '<svg width="18" height="18"')}</span><span style="font-weight:600;font-size:.92rem;color:var(--text)">${h}</span></div>`).join('')}</div>
<p style="font-size:.88rem;margin-top:16px">${t('Nobody ticks every box. We value practical ability, engineering fundamentals, curiosity, reliability, initiative and teamwork more than long lists of tools.', 'Personne ne coche toutes les cases. Nous accordons plus de valeur aux compétences pratiques, aux fondamentaux, à la curiosité, à la fiabilité, à l’initiative et à l’esprit d’équipe qu’à une longue liste d’outils.')}</p></div>
<div><div class="section-label">${t('Our culture', 'Notre culture')}</div><div class="chips">${culture.map(c => `<span>${c}</span>`).join('')}</div>
<div class="box" style="margin-top:24px"><h3>${t('What you can gain', 'Ce que vous pouvez y gagner')}</h3>${ticks(lang === 'en' ? ['Contributing to meaningful technology projects', 'Working with complementary technical talent', 'Practical engineering experience', 'Taking part in building an emerging technology company', 'Potential future paid missions and growth opportunities'] : ['Contribuer à des projets technologiques qui ont du sens', 'Travailler avec des talents techniques complémentaires', 'Acquérir une expérience d’ingénierie concrète', 'Participer à l’essor d’une entreprise technologique émergente', 'Accéder, à terme, à des missions rémunérées et à des perspectives d’évolution'])}</div></div></div>`, { cls: 'tight' })
        + section(`<div class="box accent" style="max-width:860px"><div class="section-label" style="margin-bottom:10px">${t('Collaboration model · in full transparency', 'Modèle de collaboration · en toute transparence')}</div>
<p style="color:var(--text);margin-bottom:12px">${t('Orvexa Labs is currently in its structuring phase. At this stage, no fixed monthly salary is offered. Our model provides for paid project-based missions, when they are funded, with conditions agreed before each assignment. Over time, our ambition is to create sustainable paid positions.', 'Orvexa Labs est actuellement en phase de structuration. À ce stade, aucun salaire mensuel fixe n’est proposé. Notre modèle prévoit des missions rémunérées par projet, lorsque celles-ci sont financées, avec des conditions convenues avant chaque intervention. À terme, notre ambition est de créer des postes rémunérés durables.')}</p>
<p style="font-size:.9rem">${t('This page invites expressions of interest; it does not advertise employment vacancies. Introductory conversations are voluntary, compatible with academic commitments and involve no unpaid commercial work. Any contribution to a commercial project requires a written, legally compliant agreement and remuneration terms set before work begins. No employment, compensation or equity is guaranteed, and collaboration arrangements remain subject to the applicable legal framework.', 'Cette page recueille des manifestations d’intérêt ; elle ne publie pas d’offres d’emploi. Les premiers échanges sont volontaires, compatibles avec les études et n’impliquent aucun travail commercial non rémunéré. Toute contribution à un projet commercial suppose un accord écrit conforme à la loi et des conditions de rémunération fixées avant le début du travail. Aucun emploi, rémunération ou participation au capital n’est garanti, et les modalités de collaboration restent soumises au cadre juridique applicable.')}</p></div>`, { alt: true })
        + ctaBlock({ h2: t('Do you share this ambition? Let’s get to know each other.', 'Vous partagez cette ambition ? Faisons connaissance.'), p: t('Email us your technical interests, skills, availability and, if you have one, your GitHub or portfolio. The next step is an introductory conversation.', 'Écrivez-nous en précisant vos centres d’intérêt techniques, vos compétences, vos disponibilités et, si vous en avez, votre GitHub ou portfolio. La prochaine étape : un premier échange.'),
          primary: btn(`mailto:${SITE.email}?subject=${subject}`, t('Express your interest', 'Manifester votre intérêt'), { track: 'Careers Interest', trackLabel: 'footer' }), secondary: btn(url('about', lang), t('About Orvexa Labs', 'À propos d’Orvexa Labs'), { kind: 'secondary' }) }),
    };
  },
};

const contact = {
  key: 'contact', section: 'company',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
    const services = lang === 'en' ? ['Website', 'Web or mobile app', 'E-commerce', 'Custom software', 'AI integration', 'Business automation', 'AI transformation / training', 'Technology consulting', 'Security', 'Not sure yet'] : ['Site web', 'Application web ou mobile', 'E-commerce', 'Logiciel sur mesure', 'Intégration de l’IA', 'Automatisation', 'Transformation IA / formation', 'Conseil technologique', 'Sécurité', 'Je ne sais pas encore'];
    const industries = lang === 'en' ? ['Education & training', 'Small or medium business', 'Retail & e-commerce', 'Professional services', 'Automotive', 'Logistics & operations', 'Non-profit / institution', 'Other'] : ['Éducation et formation', 'PME', 'Commerce et e-commerce', 'Services professionnels', 'Automobile', 'Logistique et opérations', 'Association / institution', 'Autre'];
    const budgets = lang === 'en' ? ['Not sure yet', 'Under £1,000', '£1,000 – £2,500', '£2,500 – £5,000', '£5,000 – £10,000', '£10,000+'] : ['Pas encore défini', 'Moins de 1 000 £', '1 000 – 2 500 £', '2 500 – 5 000 £', '5 000 – 10 000 £', 'Plus de 10 000 £'];
    const timelines = lang === 'en' ? ['Not sure yet', 'As soon as possible', 'Within 1–3 months', 'In 3–6 months', 'Just exploring'] : ['Pas encore défini', 'Dès que possible', 'Dans 1 à 3 mois', 'Dans 3 à 6 mois', 'Simple exploration'];
    const methods = lang === 'en' ? ['Email', 'Phone', 'Video call'] : ['E-mail', 'Téléphone', 'Visioconférence'];
    const opt = list => list.map(v => `<option>${v}</option>`).join('');
    const req = `<span class="req" aria-hidden="true">*</span>`;
    return {
      title: t('Contact — Send a Project Enquiry', 'Contact — envoyer une demande de projet'),
      desc: t('Tell Orvexa Labs about your project or business problem. Send an enquiry or book a free 30-minute discovery call.', 'Présentez votre projet ou votre problématique à Orvexa Labs. Envoyez une demande ou réservez un appel découverte gratuit de 30 minutes.'),
      body: `<div class="page-hero" style="padding-bottom:30px"><div class="container">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${url('home', lang)}">${t('Home', 'Accueil')}</a><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
<div class="contact-layout"><div class="contact-info">
<div class="section-label">${t('Project enquiry', 'Demande de projet')}</div>
<h1 style="font-size:clamp(1.8rem,2.7vw,2.4rem);margin-bottom:16px">${t('Tell us what’s slowing your business down.', 'Dites-nous ce qui freine votre activité.')}</h1>
<p>${t('Describe the problem in your own words. No technical specification needed. We read every enquiry and reply as soon as we can.', 'Décrivez le problème avec vos mots, sans cahier des charges technique. Nous lisons chaque demande et répondons dès que possible.')}</p>
<div style="margin-top:30px">
<div class="contact-detail"><div class="contact-detail-icon">${ICON.chat}</div><div class="contact-detail-text"><strong>${t('Prefer to talk?', 'Vous préférez en parler ?')}</strong><span><a href="${url('book', lang)}" data-track="Discovery CTA" data-track-label="contact">${t('Book a free 30-minute discovery call', 'Réserver un appel découverte gratuit de 30 minutes')}</a></span></div></div>
<div class="contact-detail"><div class="contact-detail-icon">${ICON.doc}</div><div class="contact-detail-text"><strong>${t('Email', 'E-mail')}</strong><span><a href="mailto:${SITE.email}">${SITE.email}</a></span></div></div>
<div class="contact-detail"><div class="contact-detail-icon">${ICON.phone}</div><div class="contact-detail-text"><strong>${t('Phone', 'Téléphone')}</strong><span><a href="${SITE.phoneHref}">${SITE.phone}</a></span></div></div>
</div></div>

<div><form class="contact-form" action="${SITE.formEndpoint}" method="POST" data-enquiry="project" data-success="contact-ok" novalidate>
<h2 style="font-size:1.4rem;margin-bottom:6px">${t('Send a project enquiry', 'Envoyer une demande de projet')}</h2>
<p style="font-size:.86rem;margin-bottom:24px">${t('Fields marked * are required.', 'Les champs marqués * sont obligatoires.')}</p>
<div class="hp-field" aria-hidden="true"><label>Leave empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
<input type="hidden" name="form" value="project-enquiry">
<div class="form-row">
<div class="form-group"><label for="cf-name">${t('Full name', 'Nom complet')} ${req}</label><input id="cf-name" name="name" type="text" autocomplete="name" maxlength="100" data-required><span class="err">${t('Please enter your name.', 'Merci d’indiquer votre nom.')}</span></div>
<div class="form-group"><label for="cf-email">${t('Email address', 'Adresse e-mail')} ${req}</label><input id="cf-email" name="email" type="email" autocomplete="email" maxlength="120" data-required><span class="err">${t('Please enter a valid email address.', 'Merci de saisir une adresse e-mail valide.')}</span></div>
</div>
<div class="form-group"><label for="cf-org">${t('Organisation', 'Organisation')} ${req}</label><input id="cf-org" name="organisation" type="text" autocomplete="organization" maxlength="120" data-required><span class="err">${t('Please enter your organisation (or “Individual”).', 'Merci d’indiquer votre organisation (ou « Particulier »).')}</span></div>
<div class="form-group"><label for="cf-msg">${t('Your project or business problem', 'Votre projet ou votre problématique')} ${req}</label><textarea id="cf-msg" name="message" maxlength="4000" data-required placeholder="${t('What are you trying to build, automate, improve or solve?', 'Que souhaitez-vous construire, automatiser, améliorer ou résoudre ?')}"></textarea><span class="err">${t('Please describe your project or problem.', 'Merci de décrire votre projet ou votre problématique.')}</span></div>
<details class="form-more"><summary>${t('Add more details (optional)', 'Ajouter des précisions (facultatif)')}</summary><div class="inner">
<div class="form-group"><span style="font-size:.85rem;font-weight:600;color:var(--text)" id="svc-label">${t('Services of interest', 'Services qui vous intéressent')}</span><div class="pill-group" role="group" aria-labelledby="svc-label">${services.map(s => `<button type="button" class="pill-check" aria-pressed="false" data-value="${s}">${s}</button>`).join('')}</div></div>
<div class="form-row">
<div class="form-group"><label for="cf-phone">${t('Phone number', 'Téléphone')}</label><input id="cf-phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></div>
<div class="form-group"><label for="cf-country">${t('Country', 'Pays')}</label><input id="cf-country" name="country" type="text" autocomplete="country-name" maxlength="60"></div>
</div>
<div class="form-row">
<div class="form-group"><label for="cf-industry">${t('Industry', 'Secteur')}</label><select id="cf-industry" name="industry"><option value="">—</option>${opt(industries)}</select></div>
<div class="form-group"><label for="cf-site">${t('Existing website', 'Site web existant')}</label><input id="cf-site" name="website" type="url" inputmode="url" maxlength="200" placeholder="https://"></div>
</div>
<div class="form-row">
<div class="form-group"><label for="cf-budget">${t('Indicative budget (non-binding)', 'Budget indicatif (non contractuel)')}</label><select id="cf-budget" name="budget"><option value="">—</option>${opt(budgets)}</select></div>
<div class="form-group"><label for="cf-time">${t('Preferred timeline', 'Calendrier souhaité')}</label><select id="cf-time" name="timeline"><option value="">—</option>${opt(timelines)}</select></div>
</div>
<div class="form-group"><label for="cf-method">${t('Preferred contact method', 'Moyen de contact préféré')}</label><select id="cf-method" name="contact_method"><option value="">—</option>${opt(methods)}</select></div>
</div></details>
<div class="form-group" style="flex-direction:row;align-items:flex-start;gap:10px"><input id="cf-consent" name="consent" type="checkbox" style="width:18px;height:18px;margin-top:3px;flex:none"><label for="cf-consent" style="font-weight:400;font-size:.84rem;color:var(--text2)">${t('I agree that Orvexa Labs may use these details to respond to my enquiry.', 'J’accepte qu’Orvexa Labs utilise ces informations pour répondre à ma demande.')} ${req}</label><span class="err" style="flex-basis:100%">${t('Please confirm to continue.', 'Merci de confirmer pour continuer.')}</span></div>
<button class="btn btn-primary" type="submit" style="width:100%;justify-content:center">${t('Send enquiry', 'Envoyer la demande')}</button>
<div class="form-status" role="status" aria-live="polite"></div>
<p class="form-privacy"><a href="${url('privacy', lang)}">${t('How we handle your data', 'Comment nous traitons vos données')}</a>. ${t('Your enquiry is delivered securely through Formspree, our form provider. Please don’t include passwords or sensitive personal data.', 'Votre demande est transmise de façon sécurisée via Formspree, notre prestataire de formulaires. Merci de ne pas inclure de mots de passe ni de données personnelles sensibles.')}</p>
</form>
<div class="form-success contact-form" id="contact-ok"><div class="form-success-icon" aria-hidden="true">✓</div><h2 style="font-size:1.4rem;margin-bottom:8px">${t('Enquiry received.', 'Demande bien reçue.')}</h2><p style="margin-bottom:20px">${t('Thank you. We will read it carefully and reply by email. If it would help to talk sooner, you can book a discovery call.', 'Merci. Nous allons la lire attentivement et vous répondre par e-mail. Si vous préférez échanger plus tôt, vous pouvez réserver un appel découverte.')}</p>${btn(url('book', lang), UI[lang].cta, { kind: 'secondary' })}</div>
</div></div></div></div>`,
    };
  },
};

const book = {
  key: 'book', section: 'company',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
    const steps = lang === 'en'
      ? [['Understand your goals', 'Your organisation, what you are trying to achieve and what is getting in the way.'], ['Review your situation', 'If you have existing systems, a website or a product, we look at them together.'], ['Outline an approach', 'Whether the answer looks like software, AI, automation, a combination, or none of these.'], ['Agree next steps', 'If there is a fit, we agree what happens next, usually a written scope and proposal. If not, we’ll say so.']]
      : [['Comprendre vos objectifs', 'Votre organisation, ce que vous cherchez à accomplir et ce qui vous en empêche.'], ['Faire le point', 'Si vous avez des systèmes, un site ou un produit existants, nous les regardons ensemble.'], ['Esquisser une approche', 'Logiciel, IA, automatisation, une combinaison… ou rien de tout cela.'], ['Convenir de la suite', 'S’il y a une adéquation, nous convenons des prochaines étapes, généralement un périmètre et une proposition écrits. Sinon, nous vous le dirons.']];
    return {
      title: t('Book a Free Discovery Call', 'Réserver un appel découverte gratuit'),
      desc: t('Book a free 30-minute discovery call with Orvexa Labs to discuss your project, business problem or AI plans. No obligation.', 'Réservez un appel découverte gratuit de 30 minutes avec Orvexa Labs pour parler de votre projet, de votre problématique ou de vos projets d’IA. Sans engagement.'),
      body: `<div class="page-hero"><div class="container">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${url('home', lang)}">${t('Home', 'Accueil')}</a><span aria-hidden="true">/</span><span aria-current="page">${t('Book a call', 'Prendre rendez-vous')}</span></nav>
<div class="section-label">${t('Discovery call', 'Appel découverte')}</div>
<h1>${t('A free 30-minute <span class="grad-text">conversation</span>.', 'Un échange gratuit de <span class="grad-text">30 minutes</span>.')}</h1>
<p class="lede" style="margin-bottom:50px">${t('Whether you have a defined project or simply a problem you think technology could solve, let’s talk. No hard sell, just a straight conversation about your goals and whether we are the right fit.', 'Que vous ayez un projet défini ou simplement un problème que la technologie pourrait résoudre, parlons-en. Pas de démarchage insistant, juste un échange franc sur vos objectifs et sur notre capacité à vous aider.')}</p>
<div class="book-layout"><div>
<h2 style="font-size:1.3rem;margin-bottom:20px">${t('What to expect', 'Comment se déroule l’appel')}</h2>
<div class="expect-list">${steps.map(([h, p], i) => `<div class="expect-item"><div class="expect-num">0${i + 1}</div><div><h3 style="font-size:.98rem;margin-bottom:3px">${h}</h3><p>${p}</p></div></div>`).join('')}</div>
<div style="margin-top:32px">${note(t('Calls can be held in English or French. Times are shown in your own time zone in the calendar.', 'Les appels peuvent se tenir en français ou en anglais. Les horaires s’affichent dans votre fuseau horaire.'))}</div>
<div style="margin-top:20px;padding:22px;background:var(--surface);border:1px solid var(--border2);border-radius:var(--r-sm)"><p style="font-size:.88rem;margin-bottom:12px;color:var(--text)"><strong>${t('Prefer to write first?', 'Vous préférez écrire d’abord ?')}</strong></p>${btn(url('contact', lang), UI[lang].enquiry, { kind: 'secondary', sm: true })}</div>
</div>
<div><div style="background:var(--surface);border:1px solid rgba(108,59,255,0.2);border-radius:var(--r);overflow:hidden;min-height:660px">
<iframe src="${SITE.booking}?embed=true&amp;theme=dark&amp;primaryColor=6C3BFF" width="100%" height="660" style="display:block;border:none" title="${t('Book a discovery call with Orvexa Labs', 'Réserver un appel découverte avec Orvexa Labs')}" loading="lazy"></iframe>
</div><p style="font-size:.8rem;margin-top:10px">${t('Calendar not loading?', 'Le calendrier ne s’affiche pas ?')} <a href="${SITE.booking}" target="_blank" rel="noopener" data-track="Booking Link">${t('Open the booking page', 'Ouvrir la page de réservation')}</a>.</p></div>
</div></div></div>`,
    };
  },
};

export const COMPANY_PAGES = [about, careers, contact, book];
