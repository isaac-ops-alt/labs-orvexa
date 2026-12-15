import { url } from '../routes.mjs';
import { SITE } from './common.mjs';

// NOTE: these texts describe the site's actual data practices as implemented.
// They have not been reviewed by a lawyer — see docs/IMPLEMENTATION-REPORT.md.
const wrap = (lang, h1, updated, html) => `<div class="page-hero" style="padding-bottom:20px"><div class="container-sm">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${url('home', lang)}">${lang === 'en' ? 'Home' : 'Accueil'}</a><span aria-hidden="true">/</span><span aria-current="page">${h1}</span></nav>
<div class="section-label">${lang === 'en' ? 'Legal' : 'Informations légales'}</div><h1 style="font-size:clamp(2rem,4.4vw,3rem)">${h1}</h1><p class="lede">${updated}</p></div></div>
<div class="container-sm" style="padding-bottom:100px"><div class="prose">${html}</div></div>`;

const privacy = {
  key: 'privacy', section: '',
  render(lang) {
    const en = `
<p>This policy explains what information Orvexa Labs (“we”, “us”) collects through this website, why, and what choices you have. Orvexa Labs is currently in its structuring phase ahead of formal incorporation; our legal details will be added here once registration is complete. For any privacy question, contact <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
<h2>Information you give us</h2>
<ul><li><strong>Project enquiries.</strong> When you use the contact form, we receive your name, email address, organisation and message, plus any optional details you choose to add (phone, country, industry, website, budget, timeline, preferred contact method).</li>
<li><strong>Skalen launch updates.</strong> If you ask to be notified about Skalen, we receive your email address.</li>
<li><strong>Discovery calls.</strong> Bookings are handled by Cal.com (cal.eu). The details you enter there are processed under Cal.com’s own privacy policy and shared with us so we can hold the call.</li>
<li><strong>Emails.</strong> If you email us, we receive your message and contact details.</li></ul>
<h2>How we use it</h2>
<p>We use this information only to respond to your enquiry, prepare and hold calls, send Skalen launch updates you asked for, and manage any resulting project. We do not sell your personal information, and we do not use it for unrelated marketing.</p>
<h2>Service providers</h2>
<ul><li><strong>Formspree</strong> receives and forwards form submissions to our inbox, and filters spam.</li>
<li><strong>Cal.com</strong> provides the booking calendar.</li>
<li><strong>Vercel</strong> hosts this website and keeps standard technical logs (such as IP address and browser type) for security and reliability.</li>
<li><strong>Google Fonts</strong> serves the typefaces used on this site; your browser connects to Google to load them.</li></ul>
<p>These providers may process data outside your country. We choose established providers and only share what is needed for the service.</p>
<h2>Analytics and cookies</h2>
<p>This website does not currently use analytics or advertising cookies. It stores two small preferences in your browser: your language choice, and whether you have already seen the introductory animation in this session. The embedded booking calendar may set its own cookies when you use it. If we introduce privacy-friendly analytics in future, this policy will be updated first.</p>
<h2>How long we keep information</h2>
<p>We keep enquiries and related correspondence for as long as needed to respond and manage any resulting relationship, and launch-update emails until Skalen launches or you ask us to remove them. You can ask us to delete your information at any time.</p>
<h2>Your choices and rights</h2>
<p>You can ask to access, correct or delete the personal information we hold about you, or object to its use, by emailing <a href="mailto:${SITE.email}">${SITE.email}</a>. Depending on where you live, you may also have the right to complain to your data protection authority.</p>
<h2>Changes</h2>
<p>We will update this page if our practices change, and show the date of the latest version above.</p>`;
    const fr = `
<p>Cette politique explique quelles informations Orvexa Labs (« nous ») collecte via ce site, pourquoi, et quels sont vos choix. Orvexa Labs est actuellement en phase de structuration, avant son immatriculation formelle ; nos informations légales seront ajoutées ici une fois la démarche achevée. Pour toute question relative à vos données, écrivez à <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
<h2>Les informations que vous nous transmettez</h2>
<ul><li><strong>Demandes de projet.</strong> Lorsque vous utilisez le formulaire de contact, nous recevons votre nom, votre adresse e-mail, votre organisation et votre message, ainsi que les précisions facultatives que vous choisissez d’ajouter (téléphone, pays, secteur, site web, budget, calendrier, moyen de contact préféré).</li>
<li><strong>Informations sur le lancement de Skalen.</strong> Si vous demandez à être informé du lancement de Skalen, nous recevons votre adresse e-mail.</li>
<li><strong>Appels découverte.</strong> Les réservations sont gérées par Cal.com (cal.eu). Les informations saisies y sont traitées selon la politique de confidentialité de Cal.com et nous sont transmises pour organiser l’appel.</li>
<li><strong>E-mails.</strong> Si vous nous écrivez, nous recevons votre message et vos coordonnées.</li></ul>
<h2>Utilisation</h2>
<p>Nous utilisons ces informations uniquement pour répondre à votre demande, préparer et tenir les appels, vous informer du lancement de Skalen si vous l’avez demandé, et gérer un éventuel projet. Nous ne vendons pas vos données personnelles et ne les utilisons pas à des fins de prospection sans rapport.</p>
<h2>Prestataires</h2>
<ul><li><strong>Formspree</strong> reçoit les formulaires, les transmet à notre messagerie et filtre le spam.</li>
<li><strong>Cal.com</strong> fournit le calendrier de réservation.</li>
<li><strong>Vercel</strong> héberge ce site et conserve des journaux techniques standards (adresse IP, type de navigateur) pour la sécurité et la fiabilité.</li>
<li><strong>Google Fonts</strong> fournit les polices de caractères ; votre navigateur se connecte à Google pour les charger.</li></ul>
<p>Ces prestataires peuvent traiter des données hors de votre pays. Nous choisissons des prestataires reconnus et ne partageons que le nécessaire.</p>
<h2>Mesure d’audience et cookies</h2>
<p>Ce site n’utilise actuellement ni outil de mesure d’audience ni cookies publicitaires. Il enregistre deux préférences dans votre navigateur : votre choix de langue, et le fait d’avoir déjà vu l’animation d’introduction pendant la session. Le calendrier de réservation intégré peut déposer ses propres cookies lorsque vous l’utilisez. Si nous ajoutons un jour une mesure d’audience respectueuse de la vie privée, cette politique sera mise à jour au préalable.</p>
<h2>Durée de conservation</h2>
<p>Nous conservons les demandes et échanges associés le temps nécessaire pour y répondre et gérer la relation qui peut en découler, et les e-mails d’information sur Skalen jusqu’à son lancement ou jusqu’à votre demande de suppression. Vous pouvez demander la suppression de vos informations à tout moment.</p>
<h2>Vos droits</h2>
<p>Vous pouvez demander l’accès à vos données, leur rectification ou leur suppression, ou vous opposer à leur utilisation, en écrivant à <a href="mailto:${SITE.email}">${SITE.email}</a>. Selon votre lieu de résidence, vous pouvez également saisir l’autorité de protection des données compétente.</p>
<h2>Modifications</h2>
<p>Nous mettrons cette page à jour si nos pratiques évoluent, avec la date de la dernière version ci-dessus.</p>`;
    return { title: lang === 'en' ? 'Privacy Policy' : 'Politique de confidentialité', desc: lang === 'en' ? 'How Orvexa Labs collects and uses information through this website.' : 'Comment Orvexa Labs collecte et utilise les informations via ce site.',
      body: wrap(lang, lang === 'en' ? 'Privacy Policy' : 'Politique de confidentialité', lang === 'en' ? 'Last updated: 15 December 2026' : 'Dernière mise à jour : 15 décembre 2026', lang === 'en' ? en : fr) };
  },
};

const terms = {
  key: 'terms', section: '',
  render(lang) {
    const en = `
<p>These terms govern your use of the Orvexa Labs website and set out the general basis on which we provide services. The specific terms of any project are defined in a written proposal and agreement, which take precedence over this page.</p>
<h2>Company status</h2>
<p>Orvexa Labs is currently in its structuring phase ahead of formal incorporation. The contracting party and its legal details are identified in each project agreement.</p>
<h2>Services</h2>
<p>We provide software engineering, web and mobile development, AI integration, business automation, technology consulting, security-conscious engineering and related training, alongside our own technology products. Deliverables, timelines and pricing are defined in individual proposals and agreements.</p>
<h2>Payment</h2>
<p>Payment terms, including any deposit and payment schedule, are set out in each proposal and agreement.</p>
<h2>Intellectual property</h2>
<p>Ownership and licensing arrangements are defined in each project agreement. These arrangements distinguish client-specific deliverables, pre-existing technology, reusable components and third-party software licences. Orvexa Labs’ own products, including Skalen, remain the intellectual property of Orvexa Labs. Unless a confidentiality agreement says otherwise, we may refer to completed work in our portfolio, and we only name clients who have agreed to it.</p>
<h2>Revisions and changes</h2>
<p>The number of included revision rounds is specified in each proposal. Changes beyond the agreed scope are handled through a written change request, with any impact on timeline and price agreed before work proceeds.</p>
<h2>Website content</h2>
<p>Content on this website is provided for general information. It is not professional, legal or financial advice, and we do not guarantee specific results from any service.</p>
<h2>Limitation of liability</h2>
<p>To the extent permitted by law, Orvexa Labs is not liable for indirect or consequential losses arising from the use of this website or our services, and our total liability for a project is limited as set out in the relevant agreement.</p>
<h2>Contact</h2>
<p>Questions about these terms: <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>`;
    const fr = `
<p>Ces conditions régissent l’utilisation du site d’Orvexa Labs et précisent le cadre général dans lequel nous fournissons nos services. Les conditions propres à chaque projet sont définies dans une proposition et un contrat écrits, qui prévalent sur cette page.</p>
<h2>Statut de l’entreprise</h2>
<p>Orvexa Labs est actuellement en phase de structuration, avant son immatriculation formelle. La partie contractante et ses informations légales sont précisées dans chaque contrat de projet.</p>
<h2>Services</h2>
<p>Nous proposons de l’ingénierie logicielle, du développement web et mobile, l’intégration de l’IA, l’automatisation des processus, du conseil technologique, une ingénierie soucieuse de la sécurité et des formations associées, en parallèle de nos propres produits. Livrables, délais et prix sont définis dans chaque proposition et contrat.</p>
<h2>Paiement</h2>
<p>Les conditions de paiement, y compris un éventuel acompte et l’échéancier, sont précisées dans chaque proposition et contrat.</p>
<h2>Propriété intellectuelle</h2>
<p>Les modalités de propriété et de licence sont définies dans chaque contrat de projet. Elles distinguent les livrables spécifiques au client, les technologies préexistantes, les composants réutilisables et les licences de logiciels tiers. Les produits propres d’Orvexa Labs, dont Skalen, restent la propriété intellectuelle d’Orvexa Labs. Sauf accord de confidentialité contraire, nous pouvons mentionner les travaux réalisés dans notre portfolio, et ne citons que les clients qui l’ont accepté.</p>
<h2>Modifications</h2>
<p>Le nombre de cycles de modifications inclus est précisé dans chaque proposition. Toute modification hors périmètre fait l’objet d’une demande écrite, son impact sur les délais et le prix étant convenu avant de poursuivre.</p>
<h2>Contenu du site</h2>
<p>Le contenu de ce site est fourni à titre d’information générale. Il ne constitue pas un conseil professionnel, juridique ou financier, et nous ne garantissons aucun résultat particulier.</p>
<h2>Limitation de responsabilité</h2>
<p>Dans les limites autorisées par la loi, Orvexa Labs n’est pas responsable des préjudices indirects liés à l’utilisation de ce site ou de nos services, et notre responsabilité totale pour un projet est limitée selon les termes du contrat concerné.</p>
<h2>Contact</h2>
<p>Questions sur ces conditions : <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>`;
    return { title: lang === 'en' ? 'Terms of Service' : 'Conditions d’utilisation', desc: lang === 'en' ? 'Terms of use of the Orvexa Labs website and general terms of service.' : 'Conditions d’utilisation du site et conditions générales de service d’Orvexa Labs.',
      body: wrap(lang, lang === 'en' ? 'Terms of Service' : 'Conditions d’utilisation', lang === 'en' ? 'Last updated: 15 December 2026' : 'Dernière mise à jour : 15 décembre 2026', lang === 'en' ? en : fr) };
  },
};

export const LEGAL_PAGES = [privacy, terms];
