import { url } from '../routes.mjs';
import { ARROW_NE, btn, pageHero, section, title, ctaBlock, note, ticks, ICON } from '../ui.mjs';
import { UI, SITE } from './common.mjs';
import { ARTICLES, articleCard } from './insights.mjs';

const MARK = '<svg viewBox="0 0 752 650" aria-hidden="true"><polygon fill="currentColor" points="752,0.6 645.7,118.3 272.2,118.3 169.5,221.4 283.8,336.3 412,206.3 533.6,206.6 746.4,419.6 751.1,431.6 533.1,649.6 0,649.6 110.8,529.6 481.9,529.6 583.4,427.2 474.2,316.3 346.4,444.3 219.6,444.1 0.5,220.3 218.6,0"/></svg>';

// Approved public preview: five screens from the Skalen design. Labels stay generic.
export const skalenVisual = lang => {
  const t = (en, fr) => lang === 'en' ? en : fr;
  return `<div class="product-visual sk-visual sk-showcase" role="group" aria-label="${t('Skalen app screens — design preview', 'Écrans de l’application Skalen — aperçu de conception')}">
<div class="sk-grid" aria-hidden="true"></div><div class="sk-halo" aria-hidden="true"></div>
<div class="sk-stage">
<div class="sk-phone sk-back sk-back-l" aria-hidden="true"><div class="sk-screen"><img class="is-on" src="/assets/skalen/skalen-insights.webp" alt="" width="600" height="1298" loading="lazy" decoding="async"><span class="sk-island"></span></div></div>
<div class="sk-phone sk-back sk-back-r" aria-hidden="true"><div class="sk-screen"><img class="is-on" src="/assets/skalen/skalen-complete.webp" alt="" width="600" height="1298" loading="lazy" decoding="async"><span class="sk-island"></span></div></div>
<div class="sk-main-in"><div class="sk-phone sk-main"><div class="sk-screen">
<img class="is-on" src="/assets/skalen/skalen-today.webp" alt="${t('Skalen home screen (design preview)', 'Écran d’accueil de Skalen (aperçu de conception)')}" width="600" height="1298" loading="lazy" decoding="async">
<img src="/assets/skalen/skalen-pause.webp" alt="${t('Skalen prompt inviting the user to pause (design preview)', 'Invitation de Skalen à faire une pause (aperçu de conception)')}" width="600" height="1298" loading="lazy" decoding="async">
<img src="/assets/skalen/skalen-focus.webp" alt="${t('Skalen focus session screen (design preview)', 'Écran de session de concentration Skalen (aperçu de conception)')}" width="600" height="1298" loading="lazy" decoding="async">
<span class="sk-island"></span></div></div></div>
<div class="sk-float sk-float-a" aria-hidden="true"><i>${MARK}</i><span><b>${t('Pause for a second.', 'Une pause, un instant.')}</b><small>Skalen</small></span></div>
<div class="sk-float sk-float-b" aria-hidden="true"><i><svg viewBox="0 0 24 24" fill="none" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8.5" stroke="rgba(247,245,239,.22)"/><path d="M12 3.5a8.5 8.5 0 0 1 8.2 10.7" stroke="#E9A36B"/></svg></i><span><b>${t('Time, protected.', 'Du temps protégé.')}</b><small>${t('Design preview', 'Aperçu')}</small></span></div>
</div>
<div class="sk-tabs" role="tablist" aria-label="${t('Choose a screen', 'Choisir un écran')}">
<button class="sk-tab is-on" role="tab" aria-selected="true" type="button">${t('Today', 'Aujourd’hui')}</button><button class="sk-tab" role="tab" aria-selected="false" type="button">${t('A pause', 'Une pause')}</button><button class="sk-tab" role="tab" aria-selected="false" type="button">${t('Focus', 'Concentration')}</button>
</div>
<div class="sk-chip">${t('In development · Design preview', 'En développement · Aperçu')}</div>
</div>`;
};

// Homepage chapter: Today, Pause and Focus side by side, one in front, switched only by hand.
export const skalenTrio = lang => {
  const t = (en, fr) => lang === 'en' ? en : fr;
  const screens = [
    ['today', t('Today', 'Aujourd’hui'), t('Skalen home screen, in English (design preview)', 'Écran d’accueil de Skalen, en anglais (aperçu de conception)')],
    ['pause', t('A pause', 'Une pause'), t('Skalen prompt inviting the user to pause before reopening an app, in English (design preview)', 'Invitation de Skalen à faire une pause avant de rouvrir une application, en anglais (aperçu de conception)')],
    ['focus', t('Focus', 'Concentration'), t('Skalen focus session screen, in English (design preview)', 'Écran de session de concentration de Skalen, en anglais (aperçu de conception)')],
  ];
  const POS = ['left', 'front', 'right'];
  return `<div class="trio" data-trio role="group" aria-label="${t('Skalen app screens — design preview', 'Écrans de l’application Skalen — aperçu de conception')}">
<div class="trio-stage"><span class="trio-arc" aria-hidden="true"></span>
${screens.map(([id, , alt], i) => `<div class="trio-phone" data-pos="${POS[i]}"><img src="/assets/skalen/skalen-${id}.webp" alt="${alt}" width="600" height="1298" loading="lazy" decoding="async"></div>`).join('')}
</div>
<div class="trio-tabs">${screens.map(([, label], i) => `<button type="button" aria-pressed="${i === 1}">${label}</button>`).join('')}</div>
<p class="trio-note">${t('Design preview', 'Aperçu de conception')}</p>
</div>`;
};

export const skalenText = lang => {
  const t = (en, fr) => lang === 'en' ? en : fr;
  return {
    status: t('In development · Not yet released', 'En développement · Pas encore disponible'),
    purpose: t('Skalen is a digital wellbeing product currently in development. It is designed to help people notice automatic phone habits and protect time for what matters to them.', 'Skalen est un produit de bien-être numérique actuellement en développement. Il est conçu pour aider chacun à repérer ses usages automatiques du téléphone et à préserver du temps pour ce qui compte.'),
    invite: t('What if you paused before reopening an app?', 'Et si vous faisiez une pause avant de rouvrir une appli ?'),
    short: t('Skalen is designed to help you notice when you reach for your phone out of habit, and protect time for what matters.', 'Skalen est conçu pour vous aider à repérer les moments où vous consultez votre téléphone par réflexe et à préserver du temps pour ce qui compte.'),
    benefits: lang === 'en' ? ['Helps people become aware of automatic habits', 'Supports focused, protected time', 'Designed with privacy in mind'] : ['Aide à prendre conscience des usages automatiques', 'Favorise des moments de concentration protégés', 'Conçu dans le respect de la vie privée'],
  };
};

const products = {
  key: 'products', section: 'products',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
    const s = skalenText(lang);
    return {
      title: t('Our Products — Skalen', 'Nos produits — Skalen'),
      desc: t('Orvexa Labs builds its own digital products alongside its client work. Skalen, a digital wellbeing product, is currently in development.', 'Orvexa Labs développe ses propres produits numériques en parallèle de ses projets clients. Skalen, un produit de bien-être numérique, est actuellement en développement.'),
      body: pageHero({ lang, crumbs: [[t('Home', 'Accueil'), url('home', lang)], [t('Products', 'Produits')]], label: t('Products', 'Produits'),
        h1: t('We also build our own technology.', 'Nous développons aussi nos propres technologies.'),
        lede: t('Alongside our client work, we design and develop our own digital products. Building products ourselves keeps our engineering, design and product thinking sharp, and it is how we intend to create long-term value.', 'En parallèle de nos projets clients, nous concevons et développons nos propres produits numériques. Cela entretient notre exigence en ingénierie, en design et en réflexion produit, et c’est ainsi que nous comptons créer de la valeur sur le long terme.') })
        + section(`<div class="sk-duo">
<div><p class="kick">${t('Orvexa Labs product', 'Produit Orvexa Labs')}</p>
<h2 class="sk-word" role="img" aria-label="Skalen"></h2>
<p class="sk-status">${s.status}</p>
<p>${s.purpose}</p>
${ticks(s.benefits)}
<p class="fine">${t('Skalen is not a medical or therapeutic product. Screens shown are design previews and may change.', 'Skalen n’est pas un produit médical ou thérapeutique. Les écrans présentés sont des aperçus de conception et peuvent évoluer.')}</p>
<form class="waitlist" action="${SITE.formEndpoint}" method="POST" data-enquiry="waitlist" data-success="waitlist-ok" novalidate>
<label for="wl-email">${t('Get notified when Skalen launches', 'Être informé du lancement de Skalen')}</label>
<div class="hp-field" aria-hidden="true"><input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></div>
<input type="hidden" name="form" value="skalen-waitlist">
<div class="form-group"><div class="inline-form"><input id="wl-email" type="email" name="email" autocomplete="email" maxlength="120" data-required placeholder="${t('Your email address', 'Votre adresse e-mail')}" aria-describedby="wl-privacy"><button class="hx-btn" type="submit">${t('Notify me', 'M’informer')}${ARROW_NE}</button></div><span class="err">${t('Please enter a valid email address.', 'Merci de saisir une adresse e-mail valide.')}</span></div>
<p class="form-privacy" id="wl-privacy">${t('We will only use your email to tell you about Skalen’s launch. You can ask us to delete it at any time.', 'Votre e-mail servira uniquement à vous informer du lancement de Skalen. Vous pouvez demander sa suppression à tout moment.')} <a href="${url('privacy', lang)}">${t('Privacy policy', 'Politique de confidentialité')}</a></p>
<div class="form-status" role="status" aria-live="polite"></div>
</form>
<div class="form-success" id="waitlist-ok"><h3>${t('Thank you — you’re on the list.', 'Merci, vous êtes inscrit.')}</h3><p class="fine">${t('We’ll email you when there is news about Skalen.', 'Nous vous écrirons lorsqu’il y aura du nouveau sur Skalen.')}</p></div>
<div class="built-by"><span class="built-by-mark" aria-hidden="true"></span>${t('Built by', 'Conçu par')} <strong>Orvexa Labs</strong></div>
</div>
${skalenVisual(lang)}
</div>`, { cls: 'skalen' })
        + section(`<div class="split"><div><p class="kick">${t('Why we build products', 'Pourquoi des produits')}</p><h2>${t('Services and products, two sides of the same work.', 'Services et produits, deux facettes d’un même travail.')}</h2><p>${t('Our services help organisations solve problems today and fund our growth. Our products are long-term bets on technology we believe should exist. The discipline needed to build our own products is the same discipline we bring to client work.', 'Nos services aident les organisations à résoudre leurs problèmes aujourd’hui et financent notre croissance. Nos produits sont des paris de long terme sur des technologies qui, selon nous, devraient exister. La rigueur qu’exige un produit est celle que nous apportons aux projets clients.')}</p></div>
<div class="box"><h3>${t('Have a product idea of your own?', 'Vous avez une idée de produit ?')}</h3><p>${t('We help founders and organisations turn early ideas into a first working version that real users can try.', 'Nous aidons fondateurs et organisations à transformer une idée en une première version fonctionnelle, testable par de vrais utilisateurs.')}</p>${btn(url('svc-webmobile', lang), t('MVP & product development', 'MVP et développement produit'), { kind: 'secondary' })}</div></div>`)
        + ctaBlock({ h2: t('Building something new?', 'Vous lancez quelque chose de nouveau ?'), p: t('Tell us about your idea. We’ll help you work out the smallest version worth building.', 'Parlez-nous de votre idée. Nous vous aiderons à définir la plus petite version qui vaille la peine d’être construite.'),
          primary: btn(url('book', lang), UI[lang].cta, { track: 'Discovery CTA', trackLabel: 'products' }), secondary: btn(url('contact', lang), UI[lang].enquiry, { kind: 'secondary' }) }),
    };
  },
};

const lab = {
  key: 'lab', section: 'lab',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
    const areas = lang === 'en' ? [
      ['ai', 'Applied artificial intelligence', 'How AI can be made useful, reliable and safe in everyday business tasks.'],
      ['flow', 'Automation', 'Systems that remove repetitive work while keeping people in control.'],
      ['code', 'Software engineering', 'How we design, test, ship and maintain software that lasts.'],
      ['shield', 'Cybersecurity', 'Security-conscious engineering and the new risks introduced by AI.'],
      ['eye', 'Human-computer interaction', 'Interfaces that feel natural and respect people’s attention.'],
      ['spark', 'Emerging technologies', 'Tracking new tools and finding where they become genuinely useful.'],
    ] : [
      ['ai', 'Intelligence artificielle appliquée', 'Rendre l’IA utile, fiable et sûre dans les tâches quotidiennes des organisations.'],
      ['flow', 'Automatisation', 'Des systèmes qui suppriment le travail répétitif tout en laissant la main à l’humain.'],
      ['code', 'Ingénierie logicielle', 'Concevoir, tester, livrer et maintenir des logiciels durables.'],
      ['shield', 'Cybersécurité', 'L’ingénierie soucieuse de la sécurité et les nouveaux risques liés à l’IA.'],
      ['eye', 'Interaction humain-machine', 'Des interfaces naturelles, respectueuses de l’attention de chacun.'],
      ['spark', 'Technologies émergentes', 'Suivre les nouveaux outils et identifier où ils deviennent réellement utiles.'],
    ];
    const formats = lang === 'en'
      ? [['Engineering notes', 'Short write-ups on how we solved a technical problem.'], ['Experiments', 'Clearly labelled explorations, including what didn’t work.'], ['Demonstrations', 'Non-sensitive prototypes that show an idea in action.'], ['Responsible AI evaluations', 'How we test AI behaviour, limits and failure modes.']]
      : [['Notes d’ingénierie', 'De courts retours sur la résolution d’un problème technique.'], ['Expérimentations', 'Des explorations clairement identifiées, y compris ce qui n’a pas fonctionné.'], ['Démonstrations', 'Des prototypes non sensibles qui illustrent une idée.'], ['Évaluations d’IA responsable', 'Comment nous testons le comportement, les limites et les défaillances de l’IA.']];
    const related = ARTICLES.filter(a => ['responsible-ai', 'security-ai', 'first-ai-automation'].includes(a.id));
    return {
      title: t('The Lab — Engineering Exploration at Orvexa Labs', 'Le Lab — exploration technique chez Orvexa Labs'),
      desc: t('The Lab is where Orvexa Labs explores applied AI, automation, software engineering, security and human-computer interaction, and shares what it learns.', 'Le Lab est l’espace où Orvexa Labs explore l’IA appliquée, l’automatisation, l’ingénierie logicielle, la sécurité et l’interaction humain-machine, et partage ce qu’il apprend.'),
      body: pageHero({ lang, crumbs: [[t('Home', 'Accueil'), url('home', lang)], [t('The Lab', 'Le Lab')]], label: t('The Lab', 'Le Lab'),
        h1: t('Where we explore ideas before they become products.', 'Là où nous explorons les idées avant qu’elles deviennent des produits.'),
        lede: t('The Lab is our space for technical exploration and knowledge sharing. It reflects how we think as engineers: curious, rigorous and honest about what we know and don’t yet know.', 'Le Lab est notre espace d’exploration technique et de partage de connaissances. Il reflète notre état d’esprit d’ingénieurs : curieux, rigoureux et honnêtes sur ce que nous savons, et ce que nous ne savons pas encore.') })
        + section(title({ label: t('Exploration areas', 'Domaines d’exploration'), h2: t('What we are curious about', 'Ce qui nous intéresse'), p: t('These are areas we explore. They are interests, not completed research programmes.', 'Ce sont des domaines que nous explorons : des centres d’intérêt, pas des programmes de recherche achevés.') }) + `<div class="lab-grid">${areas.map(([i, h, p]) => `<div class="lab-card"><div class="lab-icon">${ICON[i]}</div><h4>${h}</h4><p>${p}</p></div>`).join('')}</div>`, { cls: 'tight' })
        + section(`<div class="split"><div><p class="kick">${t('What we will publish', 'Ce que nous publierons')}</p><h2>${t('Open about our work, careful with what isn’t ours to share.', 'Transparents sur notre travail, prudents avec ce qui ne nous appartient pas.')}</h2><p>${t('As work is completed, the Lab will publish in the formats on the right. We never publish client data, private repositories or confidential product plans.', 'Au fil des travaux achevés, le Lab publiera dans les formats ci-contre. Nous ne publions jamais de données clients, de dépôts privés ou de plans produits confidentiels.')}</p></div>
<div class="grid-2">${formats.map(([h, p]) => `<div class="box"><h3>${h}</h3><p class="fine">${p}</p></div>`).join('')}</div></div>`)
        + section(title({ label: t('Read now', 'À lire'), h2: t('Related thinking', 'Réflexions liées') }) + `<div class="reads-grid">${related.map(a => articleCard(a, lang)).join('')}</div>`)
        + ctaBlock({ h2: t('Curious engineer? Let’s talk.', 'Ingénieur curieux ? Parlons-en.'), p: t('We are assembling a small founding technical team. Find out how early collaboration works.', 'Nous constituons une petite équipe technique fondatrice. Découvrez comment fonctionne la collaboration à ce stade.'),
          primary: btn(url('careers', lang), t('Careers & collaboration', 'Carrières et collaboration')), secondary: btn(url('insights', lang), t('Read our insights', 'Lire nos analyses'), { kind: 'secondary' }) }),
    };
  },
};

export const PRODUCT_PAGES = [products, lab];
