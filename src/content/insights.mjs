import { url, addRoute, ORIGIN } from '../routes.mjs';
import { btn, pageHero, section } from '../ui.mjs';
import { UI } from './common.mjs';

const CATS = {
  ai: { en: 'Artificial intelligence', fr: 'Intelligence artificielle' },
  automation: { en: 'Business automation', fr: 'Automatisation' },
  security: { en: 'Cybersecurity', fr: 'Cybersécurité' },
  software: { en: 'Software engineering', fr: 'Ingénierie logicielle' },
  transformation: { en: 'Digital transformation', fr: 'Transformation numérique' },
};

// Articles: practical, no invented statistics, no confidential product detail.
export const ARTICLES = [
  {
    id: 'first-ai-automation', cat: 'ai', mins: 5, date: '2026-12-15', cta: ['svc-automation', { en: 'Explore business automation', fr: 'Découvrir l’automatisation' }],
    slug: { en: 'identify-your-first-ai-automation-opportunity', fr: 'identifier-votre-premiere-opportunite-automatisation-ia' },
    title: { en: 'How to identify your first AI automation opportunity', fr: 'Comment identifier votre première opportunité d’automatisation par l’IA' },
    excerpt: { en: 'You don’t need a grand AI strategy to start. You need one repetitive process that is worth improving first.', fr: 'Inutile d’avoir une grande stratégie IA pour commencer. Il vous faut un processus répétitif qui mérite d’être amélioré en premier.' },
    body: {
      en: `<p>Most organisations don’t need an AI strategy document to get started. They need one process that currently costs hours every week, and an honest look at whether technology can genuinely improve it.</p>
<h2>Start with pain, not possibility</h2>
<p>“Where could we use AI?” is too open a question: almost anything qualifies, so nothing gets prioritised. A better question is: which task does someone on your team dread every week because it is repetitive, manual and doesn’t require real judgement?</p>
<h2>Look for structured, repeatable work</h2>
<p>AI and automation work best when inputs and outputs are predictable: answering the same category of question, sorting the same type of document, following the same decision rules. Work that depends heavily on judgement, relationships or negotiation is usually the wrong place to start.</p>
<h2>Measure before you build</h2>
<p>Before recommending anything, ask three questions: how often does the task happen, how long does it take, and who does it? A task that takes twenty minutes a week is rarely worth automating yet. The same task done daily by three people may well be.</p>
<h2>Check the data and the risk</h2>
<ul><li>Is the information the process needs available in a usable form?</li><li>What happens if the system makes a mistake, and who would notice?</li><li>Does the process involve personal or confidential data that needs extra protection?</li></ul>
<h2>Keep the first step small</h2>
<p>Organisations that adopt AI successfully rarely start with a company-wide rollout. They start with one workflow, agree how success will be measured, test it, and expand only when it works. That is the logic behind our <a href="{{ai-transformation}}">AI Transformation</a> approach.</p>`,
      fr: `<p>La plupart des organisations n’ont pas besoin d’un document de stratégie IA pour se lancer. Il leur faut un processus qui coûte aujourd’hui des heures chaque semaine, et un regard honnête sur la capacité de la technologie à l’améliorer réellement.</p>
<h2>Partir du problème, pas des possibilités</h2>
<p>« Où pourrions-nous utiliser l’IA ? » est une question trop ouverte : presque tout s’y prête, donc rien n’est priorisé. Mieux vaut se demander : quelle tâche un membre de l’équipe redoute-t-il chaque semaine parce qu’elle est répétitive, manuelle et ne demande pas de véritable jugement ?</p>
<h2>Repérer le travail structuré et répétable</h2>
<p>L’IA et l’automatisation donnent le meilleur d’elles-mêmes lorsque les entrées et les sorties sont prévisibles : répondre au même type de question, trier le même type de document, appliquer les mêmes règles de décision. Les tâches qui reposent surtout sur le jugement, la relation ou la négociation sont rarement le bon point de départ.</p>
<h2>Mesurer avant de construire</h2>
<p>Avant toute recommandation, trois questions : à quelle fréquence la tâche revient-elle, combien de temps prend-elle, et qui s’en charge ? Une tâche de vingt minutes par semaine mérite rarement d’être automatisée. La même tâche effectuée chaque jour par trois personnes, peut-être.</p>
<h2>Vérifier les données et les risques</h2>
<ul><li>Les informations nécessaires au processus sont-elles disponibles sous une forme exploitable ?</li><li>Que se passe-t-il si le système se trompe, et qui s’en apercevrait ?</li><li>Le processus implique-t-il des données personnelles ou confidentielles à protéger davantage ?</li></ul>
<h2>Commencer petit</h2>
<p>Les organisations qui réussissent leur adoption de l’IA commencent rarement par un déploiement global. Elles choisissent un processus, définissent comment mesurer le succès, testent, puis étendent seulement si cela fonctionne. C’est la logique de notre démarche de <a href="{{ai-transformation}}">Transformation IA</a>.</p>`,
    },
  },
  {
    id: 'ai-employees', cat: 'transformation', mins: 4, date: '2026-12-15', cta: ['ai-transformation', { en: 'See the AI Transformation programme', fr: 'Voir le programme Transformation IA' }],
    slug: { en: 'what-ai-means-for-employees', fr: 'ce-que-l-ia-change-pour-les-salaries' },
    title: { en: 'What AI actually means for employees', fr: 'Ce que l’IA change vraiment pour les salariés' },
    excerpt: { en: 'Less about replacement, more about what the working day looks like once the repetitive parts are handled.', fr: 'Moins une question de remplacement que de contenu du travail, une fois les tâches répétitives prises en charge.' },
    body: {
      en: `<p>Much of the anxiety about AI at work comes from headlines rather than first-hand experience. People often feel differently once they have used AI on a real task from their own job.</p>
<h2>A shift in what fills the day</h2>
<p>In many roles, AI is most useful for the repetitive part of the work: drafting a first version, summarising a long document, sorting routine requests. What remains is often the part people found more interesting in the first place: judgement, relationships, decisions.</p>
<h2>The key skill is knowing when to trust it</h2>
<p>AI tools can sound confident even when they are wrong. The people who get the most value from them are not those who use them for everything, but those who have learned where they are reliable and where a second look is essential. That is a skill, and it can be taught.</p>
<h2>Education works better than mandates</h2>
<p>Rolling out an AI tool without explaining what it does well, what it does badly and what data it may use tends to create either blind over-reliance or complete avoidance. A short, practical session built around real tasks usually does more than a policy document on its own.</p>
<h2>Leaders set the tone</h2>
<p>Teams adopt AI more safely when leaders are clear about what is encouraged, what is off-limits (for example, pasting confidential client data into public tools) and how mistakes will be handled. Clarity reduces both risk and fear.</p>`,
      fr: `<p>Une grande partie de l’inquiétude liée à l’IA au travail vient des gros titres plutôt que de l’expérience vécue. Le regard change souvent une fois que l’on a utilisé l’IA sur une vraie tâche de son propre métier.</p>
<h2>Un déplacement de ce qui remplit la journée</h2>
<p>Dans beaucoup de métiers, l’IA est surtout utile pour la part répétitive du travail : rédiger un premier jet, résumer un long document, trier des demandes courantes. Il reste souvent la partie la plus intéressante : le jugement, la relation, la décision.</p>
<h2>La compétence clé : savoir quand lui faire confiance</h2>
<p>Les outils d’IA peuvent paraître sûrs d’eux même lorsqu’ils se trompent. Ceux qui en tirent le plus de valeur ne les utilisent pas pour tout : ils ont appris où ils sont fiables et où une vérification s’impose. C’est une compétence, et elle s’apprend.</p>
<h2>Former plutôt qu’imposer</h2>
<p>Déployer un outil d’IA sans expliquer ce qu’il fait bien, ce qu’il fait mal et quelles données il peut utiliser conduit soit à une confiance aveugle, soit à un rejet total. Une courte session pratique, construite autour de tâches réelles, est généralement plus efficace qu’une simple note de politique interne.</p>
<h2>Les dirigeants donnent le ton</h2>
<p>Les équipes adoptent l’IA plus sereinement lorsque la direction précise ce qui est encouragé, ce qui est exclu (par exemple, copier des données confidentielles de clients dans des outils publics) et comment les erreurs seront traitées. La clarté réduit à la fois le risque et la peur.</p>`,
    },
  },
  {
    id: 'workflows', cat: 'automation', mins: 6, date: '2026-12-15', cta: ['svc-automation', { en: 'Explore workflow automation', fr: 'Découvrir l’automatisation des processus' }],
    slug: { en: 'business-workflows-ready-for-automation', fr: 'processus-metier-prets-pour-l-automatisation' },
    title: { en: 'Five business workflows that are often ready for automation', fr: 'Cinq processus métier souvent prêts pour l’automatisation' },
    excerpt: { en: 'From enquiry follow-up to reporting: common workflows where automation is often a sensible first step.', fr: 'Du suivi des demandes au reporting : des processus courants où l’automatisation est souvent un premier pas judicieux.' },
    body: {
      en: `<p>Some workflows are good candidates for automation: the pattern is predictable, the volume is high enough to matter and the current process is manual. These five come up often. Whether they are right for you depends on your volumes, tools and risks.</p>
<h2>1. Enquiry follow-up</h2>
<p>Enquiries that wait a day for a reply can lose momentum. An automatic acknowledgement, routing to the right person and a reminder if nobody responds keep things moving, with a human taking over the actual conversation.</p>
<h2>2. Invoice and payment reminders</h2>
<p>Chasing overdue payments is repetitive and easy to forget. Clear rules, polite scheduled reminders and an escalation step for sensitive accounts can reduce the manual effort without removing human judgement.</p>
<h2>3. Support request triage</h2>
<p>Many requests fall into a handful of categories. Automatically tagging and routing them, and suggesting draft answers for staff to review, lets the team focus on the cases that genuinely need attention.</p>
<h2>4. Internal reporting</h2>
<p>If someone spends hours each week copying figures between systems to build the same report, that report is usually a strong candidate for automation, provided the source data is reliable.</p>
<h2>5. Onboarding clients, students or staff</h2>
<p>Collecting documents, creating accounts and sending welcome information follow the same steps every time. Automating the repetitive parts lets the human moments feel more deliberate, not less.</p>
<h2>Before you automate</h2>
<ul><li>Map the current process as it really works, including the exceptions.</li><li>Decide what should never happen without human approval.</li><li>Agree how you will measure whether the change helped: time spent, delays, errors.</li></ul>`,
      fr: `<p>Certains processus se prêtent bien à l’automatisation : le schéma est prévisible, le volume suffisant pour compter et le fonctionnement actuel est manuel. Ces cinq exemples reviennent souvent. Leur pertinence pour vous dépend de vos volumes, de vos outils et de vos risques.</p>
<h2>1. Le suivi des demandes</h2>
<p>Une demande qui attend une journée avant d’obtenir une réponse peut perdre de son élan. Un accusé de réception automatique, l’orientation vers la bonne personne et un rappel en l’absence de réponse maintiennent la dynamique, l’échange lui-même restant assuré par une personne.</p>
<h2>2. Les relances de factures et de paiements</h2>
<p>Relancer les impayés est répétitif et facile à oublier. Des règles claires, des relances courtoises planifiées et une étape d’escalade pour les comptes sensibles réduisent l’effort manuel sans supprimer le jugement humain.</p>
<h2>3. Le tri des demandes d’assistance</h2>
<p>Beaucoup de demandes relèvent de quelques catégories. Les étiqueter et les orienter automatiquement, et proposer des brouillons de réponse relus par l’équipe, permet de se concentrer sur les cas qui le méritent vraiment.</p>
<h2>4. Le reporting interne</h2>
<p>Si quelqu’un passe des heures chaque semaine à recopier des chiffres d’un système à l’autre pour produire le même rapport, ce rapport est généralement un bon candidat à l’automatisation, à condition que les données sources soient fiables.</p>
<h2>5. L’accueil de nouveaux clients, élèves ou collaborateurs</h2>
<p>La collecte de documents, la création de comptes et l’envoi des informations de bienvenue suivent toujours les mêmes étapes. Automatiser la part répétitive rend les moments humains plus intentionnels, et non l’inverse.</p>
<h2>Avant d’automatiser</h2>
<ul><li>Décrivez le processus tel qu’il fonctionne réellement, exceptions comprises.</li><li>Déterminez ce qui ne doit jamais se produire sans validation humaine.</li><li>Convenez de la façon de mesurer l’effet du changement : temps passé, délais, erreurs.</li></ul>`,
    },
  },
  {
    id: 'responsible-ai', cat: 'ai', mins: 5, date: '2026-12-15', cta: ['svc-ai', { en: 'Explore AI integration', fr: 'Découvrir l’intégration de l’IA' }],
    slug: { en: 'building-ai-features-responsibly', fr: 'concevoir-des-fonctionnalites-ia-de-facon-responsable' },
    title: { en: 'Building AI features responsibly', fr: 'Concevoir des fonctionnalités d’IA de façon responsable' },
    excerpt: { en: 'What to think about before shipping an AI feature, including the claims you choose not to make.', fr: 'Les questions à se poser avant de lancer une fonctionnalité d’IA, y compris les promesses à ne pas faire.' },
    body: {
      en: `<p>It is easy to add an AI feature to a product and call it innovation. It is harder, and more important, to think carefully about what that feature does for, and to, the person using it.</p>
<h2>Be precise about what the feature is</h2>
<p>Describe what an AI feature actually does, not what it might one day do. If a tool offers general guidance, it should not suggest professional advice. If a capability is planned, it should not be presented as available. Precision builds more trust than ambition.</p>
<h2>Keep a human in the loop where it matters</h2>
<p>For decisions that affect people’s money, health, access or reputation, AI should support a human decision, not replace it. Design the review step deliberately: who checks, when, and what happens when they disagree with the system.</p>
<h2>Treat privacy as architecture</h2>
<p>When a product handles personal information, privacy has to be decided in the data model: what is collected, where it is processed, how long it is kept and who can access it. A privacy policy written afterwards cannot fix a design that collects too much.</p>
<h2>Test for failure, not only success</h2>
<p>Evaluate how a feature behaves with unusual inputs, ambiguous requests and attempts to misuse it. Define in advance what “good enough” means, and monitor it after launch, because AI systems can behave differently as real usage grows.</p>
<h2>Ship less, and say so</h2>
<p>Calling something “in development” instead of overselling it is not a weakness. It lets you build the next version on what is actually true.</p>`,
      fr: `<p>Il est facile d’ajouter une fonctionnalité d’IA à un produit et de parler d’innovation. Il est plus difficile, et plus important, de réfléchir à ce que cette fonctionnalité apporte réellement à la personne qui l’utilise, et à son impact sur elle.</p>
<h2>Être précis sur ce que fait la fonctionnalité</h2>
<p>Décrivez ce qu’une fonctionnalité d’IA fait aujourd’hui, pas ce qu’elle pourrait faire un jour. Un outil qui donne des repères généraux ne doit pas laisser croire à un conseil professionnel. Une capacité prévue ne doit pas être présentée comme disponible. La précision inspire plus confiance que l’ambition.</p>
<h2>Garder l’humain dans la boucle quand c’est important</h2>
<p>Pour les décisions qui touchent à l’argent, à la santé, à l’accès ou à la réputation des personnes, l’IA doit éclairer une décision humaine, pas la remplacer. Concevez l’étape de vérification avec soin : qui contrôle, à quel moment, et que se passe-t-il en cas de désaccord avec le système.</p>
<h2>Traiter la confidentialité comme un choix d’architecture</h2>
<p>Lorsqu’un produit traite des données personnelles, la confidentialité se décide dans le modèle de données : ce qui est collecté, où c’est traité, combien de temps c’est conservé et qui y a accès. Une politique de confidentialité rédigée après coup ne corrige pas une conception qui collecte trop.</p>
<h2>Tester l’échec, pas seulement le succès</h2>
<p>Évaluez le comportement d’une fonctionnalité face à des entrées inhabituelles, des demandes ambiguës ou des tentatives de détournement. Définissez à l’avance ce que « suffisamment bon » signifie, et surveillez-le après le lancement : un système d’IA peut se comporter différemment à mesure que l’usage réel augmente.</p>
<h2>Livrer moins, et le dire</h2>
<p>Annoncer qu’un produit est « en développement » plutôt que de le survendre n’est pas une faiblesse. C’est ce qui permet de construire la version suivante sur des bases vraies.</p>`,
    },
  },
  {
    id: 'security-ai', cat: 'security', mins: 5, date: '2026-12-15', cta: ['svc-security', { en: 'See how we approach security', fr: 'Notre approche de la sécurité' }],
    slug: { en: 'cybersecurity-and-ai', fr: 'cybersecurite-et-intelligence-artificielle' },
    title: { en: 'Why cybersecurity needs to evolve with AI', fr: 'Pourquoi la cybersécurité doit évoluer avec l’IA' },
    excerpt: { en: 'AI changes both what needs protecting and how attackers operate. Here is what that means in practice.', fr: 'L’IA change à la fois ce qu’il faut protéger et la façon dont opèrent les attaquants. Ce que cela implique concrètement.' },
    body: {
      en: `<p>AI changes two things at once: what is worth protecting, and how the people trying to get past your defences operate. Security thinking has to account for both.</p>
<h2>New surface area</h2>
<p>Once an AI assistant is connected to internal data, or allowed to take actions on someone’s behalf, that integration becomes part of the attack surface. Access controls, data boundaries and audit trails need to be designed in from the start, not added after something goes wrong.</p>
<h2>More convincing attacks</h2>
<p>Phishing emails, fake support messages and impersonation attempts are harder to spot when they are well written and personalised. Technical defences matter, but so does helping people recognise what to verify before they click, pay or share.</p>
<h2>Practical steps for any organisation</h2>
<ul><li>Decide which data may and may not be shared with external AI tools.</li><li>Give AI integrations the minimum access they need, nothing more.</li><li>Log what automated systems do, so actions can be reviewed.</li><li>Use multi-factor authentication on email and key business accounts.</li><li>Agree a simple process for verifying payment or bank-detail changes.</li></ul>
<h2>Security as a default</h2>
<p>We treat security-conscious engineering as a baseline for anything we build: data handled deliberately, access scoped tightly and privacy considered at the architecture stage. Specialist assessments are a separate matter and should be carried out by qualified, authorised professionals.</p>`,
      fr: `<p>L’IA change deux choses à la fois : ce qu’il faut protéger, et la façon dont opèrent ceux qui cherchent à contourner vos défenses. La réflexion sur la sécurité doit intégrer les deux.</p>
<h2>Une nouvelle surface d’attaque</h2>
<p>Dès qu’un assistant d’IA est connecté à des données internes, ou autorisé à agir au nom de quelqu’un, cette intégration fait partie de la surface d’attaque. Contrôles d’accès, limites sur les données et journaux d’audit doivent être prévus dès la conception, pas ajoutés après un incident.</p>
<h2>Des attaques plus convaincantes</h2>
<p>Courriels d’hameçonnage, faux messages d’assistance et usurpations d’identité sont plus difficiles à repérer lorsqu’ils sont bien rédigés et personnalisés. Les protections techniques comptent, mais aider chacun à savoir quoi vérifier avant de cliquer, de payer ou de partager compte tout autant.</p>
<h2>Des mesures concrètes pour toute organisation</h2>
<ul><li>Définir quelles données peuvent, ou non, être partagées avec des outils d’IA externes.</li><li>N’accorder aux intégrations d’IA que les accès strictement nécessaires.</li><li>Journaliser les actions des systèmes automatisés pour pouvoir les vérifier.</li><li>Activer l’authentification à plusieurs facteurs sur la messagerie et les comptes clés.</li><li>Prévoir une procédure simple de vérification des changements de coordonnées bancaires.</li></ul>
<h2>La sécurité par défaut</h2>
<p>Nous considérons l’ingénierie soucieuse de la sécurité comme un socle pour tout ce que nous construisons : données traitées avec intention, accès strictement limités et confidentialité pensée dès l’architecture. Les audits spécialisés sont un autre sujet et doivent être confiés à des professionnels qualifiés et habilités.</p>`,
    },
  },
  {
    id: 'evaluate-proposal', cat: 'software', mins: 6, date: '2026-12-15', cta: ['svc-consulting', { en: 'Explore technology consulting', fr: 'Découvrir le conseil technologique' }],
    slug: { en: 'how-to-evaluate-a-software-development-proposal', fr: 'comment-evaluer-une-proposition-de-developpement-logiciel' },
    title: { en: 'How to evaluate a software development proposal', fr: 'Comment évaluer une proposition de développement logiciel' },
    excerpt: { en: 'Price matters, but it is rarely the best way to compare proposals. Here is what to look for instead.', fr: 'Le prix compte, mais c’est rarement le meilleur critère pour comparer des propositions. Voici quoi regarder.' },
    body: {
      en: `<p>When you receive several proposals for a website, an application or an automation project, the totals are the easiest thing to compare and often the least informative. These questions help you compare what you would actually get.</p>
<h2>Has the supplier understood the problem?</h2>
<p>A good proposal restates your objectives in its own words and explains how the solution addresses them. If it could have been sent to any business, it probably was.</p>
<h2>Is the scope explicit?</h2>
<ul><li>Which features, pages or integrations are included, and which are not?</li><li>How many rounds of revisions are included?</li><li>Who provides content, data and access to existing systems, and when?</li></ul>
<h2>How will the work be delivered?</h2>
<p>Look for stages with something you can review at each step: designs, a prototype, a test version. Regular checkpoints reduce the risk of discovering a problem at the end.</p>
<h2>Who owns what afterwards?</h2>
<p>Ownership and licensing should be stated clearly, distinguishing work created specifically for you, the supplier’s pre-existing components and third-party software licences. Also check where the system will be hosted and who controls the accounts.</p>
<h2>What happens after launch?</h2>
<p>Ask what is included after go-live: bug fixes for how long, whether updates and monitoring are covered, and what an ongoing support arrangement would cost. A cheaper build with no support plan can become the more expensive option.</p>
<h2>How is security handled?</h2>
<p>Even a simple website collects data through its forms. Ask how data is protected, how access is managed and how software will be kept up to date.</p>`,
      fr: `<p>Lorsque vous recevez plusieurs propositions pour un site, une application ou un projet d’automatisation, les montants sont ce qu’il y a de plus facile à comparer, et souvent de moins instructif. Ces questions vous aident à comparer ce que vous obtiendrez réellement.</p>
<h2>Le prestataire a-t-il compris le problème ?</h2>
<p>Une bonne proposition reformule vos objectifs avec ses propres mots et explique comment la solution y répond. Si elle aurait pu être envoyée à n’importe quelle entreprise, c’est probablement le cas.</p>
<h2>Le périmètre est-il explicite ?</h2>
<ul><li>Quelles fonctionnalités, pages ou intégrations sont incluses, et lesquelles ne le sont pas ?</li><li>Combien de cycles de modifications sont prévus ?</li><li>Qui fournit les contenus, les données et les accès aux systèmes existants, et à quel moment ?</li></ul>
<h2>Comment le travail sera-t-il livré ?</h2>
<p>Recherchez des étapes qui produisent quelque chose à valider : maquettes, prototype, version de test. Des points de contrôle réguliers réduisent le risque de découvrir un problème à la fin.</p>
<h2>À qui appartient quoi ensuite ?</h2>
<p>La propriété et les licences doivent être clairement précisées, en distinguant ce qui est créé spécifiquement pour vous, les composants préexistants du prestataire et les licences de logiciels tiers. Vérifiez aussi où le système sera hébergé et qui contrôle les comptes.</p>
<h2>Que se passe-t-il après la mise en ligne ?</h2>
<p>Demandez ce qui est inclus après le lancement : correction des anomalies et pendant combien de temps, mises à jour et supervision, et coût d’un éventuel contrat de suivi. Un développement moins cher sans plan de maintenance peut finir par coûter plus.</p>
<h2>Comment la sécurité est-elle traitée ?</h2>
<p>Même un site simple collecte des données via ses formulaires. Demandez comment ces données sont protégées, comment les accès sont gérés et comment les logiciels seront tenus à jour.</p>`,
    },
  },
];

// Cover images (Unsplash licence), stored locally in /assets/insights/
const ALT = {
  'first-ai-automation': { en: 'A humanoid robot reading on a bench', fr: 'Un robot humanoïde en train de lire sur un banc' },
  'ai-employees': { en: 'Two colleagues working together at a computer', fr: 'Deux collègues travaillant ensemble devant un ordinateur' },
  'workflows': { en: 'An analytics dashboard with charts on a laptop screen', fr: 'Un tableau de bord analytique avec des graphiques sur un écran' },
  'responsible-ai': { en: 'Three-dimensional letters “AI” surrounded by network lines', fr: 'Les lettres « AI » en trois dimensions entourées de lignes de réseau' },
  'security-ai': { en: 'Green computer code streaming down a dark screen', fr: 'Du code informatique vert défilant sur un écran sombre' },
  'evaluate-proposal': { en: 'A team reviewing documents in a meeting', fr: 'Une équipe examinant des documents en réunion' },
};
ARTICLES.forEach(a => addRoute('art-' + a.id, `/en/insights/${a.slug.en}/`, `/fr/analyses/${a.slug.fr}/`));

const fmt = (d, lang) => new Date(d + 'T12:00:00Z').toLocaleDateString(lang === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

export const articleCard = (a, lang) => `<a class="blog-card" href="${url('art-' + a.id, lang)}">
<div class="blog-card-img"><img src="/assets/insights/${a.id}-sm.webp" alt="${ALT[a.id][lang]}" width="640" height="336" loading="lazy" decoding="async"></div>
<div class="blog-card-body"><div class="blog-meta"><span class="blog-cat">${CATS[a.cat][lang]}</span><span>·</span><span>${a.mins} min</span></div><h3>${a.title[lang]}</h3><p>${a.excerpt[lang]}</p></div></a>`;

const index = {
  key: 'insights', section: 'insights',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
    return {
      title: t('Insights — Practical Thinking on AI, Automation & Software', 'Analyses — IA, automatisation et logiciel, en pratique'),
      desc: t('Practical articles for business leaders and technical teams on AI adoption, automation, software and security.', 'Des articles pratiques pour dirigeants et équipes techniques sur l’adoption de l’IA, l’automatisation, le logiciel et la sécurité.'),
      body: pageHero({ crumbs: [[t('Home', 'Accueil'), url('home', lang)], [t('Insights', 'Analyses')]], label: t('Insights', 'Analyses'),
        h1: t('Practical thinking on <span class="grad-text">technology</span>.', 'Des analyses <span class="grad-text">concrètes</span> sur la technologie.'),
        lede: t('Short, useful articles for decision-makers and technical teams: how to approach AI, automation, software projects and security without the hype.', 'Des articles courts et utiles pour les décideurs et les équipes techniques : comment aborder l’IA, l’automatisation, les projets logiciels et la sécurité, sans effet de mode.') })
        + section(`<div class="blog-grid">${ARTICLES.slice().reverse().map(a => articleCard(a, lang)).join('')}</div>`, { cls: 'tight' }),
    };
  },
};

const posts = ARTICLES.map(a => ({
  key: 'art-' + a.id, section: 'insights',
  render(lang) {
    const t = (en, fr) => lang === 'en' ? en : fr;
    const body = a.body[lang].replace(/\{\{([a-z-]+)\}\}/g, (_, k) => url(k, lang));
    const others = ARTICLES.filter(x => x.id !== a.id).slice(0, 3);
    return {
      title: a.title[lang], desc: a.excerpt[lang], ogType: 'article', ogImage: `/assets/insights/${a.id}.webp`,
      schema: [{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title[lang], image: ORIGIN + `/assets/insights/${a.id}.webp`, description: a.excerpt[lang], datePublished: a.date, inLanguage: lang,
        author: { '@type': 'Organization', name: 'Orvexa Labs', url: ORIGIN }, publisher: { '@type': 'Organization', name: 'Orvexa Labs', logo: { '@type': 'ImageObject', url: ORIGIN + '/assets/apple-touch-icon.png' } },
        mainEntityOfPage: ORIGIN + url('art-' + a.id, lang) }],
      body: `<article><div class="page-hero" style="padding-bottom:20px"><div class="container-sm">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${url('home', lang)}">${t('Home', 'Accueil')}</a><span aria-hidden="true">/</span><a href="${url('insights', lang)}">${t('Insights', 'Analyses')}</a></nav>
<div class="blog-meta"><span class="blog-cat">${CATS[a.cat][lang]}</span><span>·</span><span>${a.mins} min</span><span>·</span><time datetime="${a.date}">${fmt(a.date, lang)}</time></div>
<h1 style="font-size:clamp(1.9rem,4.4vw,3rem)">${a.title[lang]}</h1>
<p class="lede">${a.excerpt[lang]}</p></div></div>
<div class="container-sm" style="padding-bottom:40px"><figure class="article-cover article-photo"><img src="/assets/insights/${a.id}.webp" alt="${ALT[a.id][lang]}" width="1200" height="630" decoding="async" fetchpriority="high"><span>${CATS[a.cat][lang]}</span></figure>
<div class="prose">${body}</div>
<div class="article-end"><h2>${t('Want to apply this to your organisation?', 'Envie d’appliquer cela à votre organisation ?')}</h2><p style="margin-bottom:18px">${t('A short discovery call is enough to see whether there is a sensible next step.', 'Un court appel découverte suffit pour voir s’il existe une prochaine étape pertinente.')}</p>
<div style="display:flex;flex-wrap:wrap;gap:12px">${btn(url('book', lang), UI[lang].cta, { track: 'Discovery CTA', trackLabel: 'article-' + a.id })}${btn(url(a.cta[0], lang), a.cta[1][lang], { kind: 'secondary' })}</div></div>
</div></article>`
        + section(`<h2 style="font-size:1.5rem;margin-bottom:28px">${t('More insights', 'D’autres analyses')}</h2><div class="blog-grid">${others.map(o => articleCard(o, lang)).join('')}</div>`, { alt: true, cls: 'tight' }),
    };
  },
}));

export const INSIGHT_PAGES = [index, ...posts];
