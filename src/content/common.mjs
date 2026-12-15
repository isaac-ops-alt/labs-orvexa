// Company facts and interface text used on every page.
// ONLY verified facts belong in SITE. Anything awaiting confirmation stays null.
export const SITE = {
  name: 'Orvexa Labs',
  email: 'strategy@orvexalab.tech',
  phone: '+44 7405 092285',           // existing published number — confirm it is the approved business line
  phoneHref: 'tel:+447405092285',
  booking: 'https://cal.eu/orvexalabs/freediscoverycall',
  formEndpoint: 'https://formspree.io/f/xreoryrl', // existing Formspree form — delivery to be confirmed with a live test
  registration: null,                 // add legal name + registration number once incorporation is complete
  social: { linkedin: null, instagram: null, github: null }, // add real profile URLs; empty links are not rendered
};

export const UI = {
  en: {
    skip: 'Skip to content',
    nav: { solutions: 'Solutions', services: 'Services', products: 'Products', lab: 'The Lab', insights: 'Insights', company: 'Company', menu: 'Menu',
      allSolutions: 'All solutions', allServices: 'All services', about: 'About Orvexa', work: 'Selected work', careers: 'Careers & collaboration', contact: 'Contact' },
    cta: 'Book a Discovery Call', ctaShort: 'Book a call', enquiry: 'Send a Project Enquiry', learnMore: 'Learn more', explore: 'Explore',
    footerAbout: 'Orvexa Labs designs software, integrates AI and automates business operations, while building its own digital products.',
    stage: 'Orvexa Labs is an emerging technology company currently in its structuring phase.',
    rights: 'All rights reserved.',
    legal: 'Legal', privacy: 'Privacy', terms: 'Terms', language: 'Language',
    langName: 'English', otherLang: 'Français',
    backTop: 'Back to top',
    form: { fix: 'Please check the highlighted fields.', sending: 'Sending…', error: 'Your message could not be sent. Please try again, or email strategy@orvexalab.tech.' },
  },
  fr: {
    skip: 'Aller au contenu',
    nav: { solutions: 'Solutions', services: 'Services', products: 'Produits', lab: 'Le Lab', insights: 'Analyses', company: 'Entreprise', menu: 'Menu',
      allSolutions: 'Toutes les solutions', allServices: 'Tous les services', about: 'À propos d’Orvexa', work: 'Réalisations', careers: 'Carrières et collaboration', contact: 'Contact' },
    cta: 'Réserver un appel découverte', ctaShort: 'Prendre rendez-vous', enquiry: 'Envoyer une demande de projet', learnMore: 'En savoir plus', explore: 'Découvrir',
    footerAbout: 'Orvexa Labs conçoit des logiciels, intègre l’intelligence artificielle et automatise les opérations des organisations, tout en développant ses propres produits numériques.',
    stage: 'Orvexa Labs est une entreprise technologique émergente, actuellement en phase de structuration.',
    rights: 'Tous droits réservés.',
    legal: 'Mentions', privacy: 'Confidentialité', terms: 'Conditions', language: 'Langue',
    langName: 'Français', otherLang: 'English',
    backTop: 'Retour en haut',
    form: { fix: 'Merci de vérifier les champs signalés.', sending: 'Envoi en cours…', error: 'Votre message n’a pas pu être envoyé. Réessayez, ou écrivez-nous à strategy@orvexalab.tech.' },
  },
};

// Short labels for menus (title + one-line description), shared by nav and footer
export const MENU = {
  solutions: [
    ['sol-education', { en: ['Education & training', 'Administration, reporting and communication'], fr: ['Éducation et formation', 'Administration, suivi et communication'] }],
    ['sol-sme', { en: ['Small & medium businesses', 'Workflows, customer management, reporting'], fr: ['PME', 'Processus, gestion client, tableaux de bord'] }],
    ['sol-automotive', { en: ['Automotive businesses', 'Enquiries, quotes and bookings online'], fr: ['Automobile', 'Demandes, devis et réservations en ligne'] }],
    ['sol-ecommerce', { en: ['Retail & e-commerce', 'Online stores, orders and payments'], fr: ['Commerce et e-commerce', 'Boutiques en ligne, commandes, paiements'] }],
  ],
  services: [
    ['svc-software', { en: ['Software engineering', 'Business platforms, APIs, dashboards'], fr: ['Ingénierie logicielle', 'Plateformes métier, API, tableaux de bord'] }],
    ['svc-webmobile', { en: ['Web & mobile development', 'Websites, web apps, mobile apps, MVPs'], fr: ['Développement web et mobile', 'Sites, applications web et mobiles, MVP'] }],
    ['svc-ai', { en: ['AI integration', 'Assistants, document processing, AI features'], fr: ['Intégration de l’IA', 'Assistants, traitement de documents, IA métier'] }],
    ['svc-automation', { en: ['Business automation', 'Fewer manual steps, connected tools'], fr: ['Automatisation', 'Moins de tâches manuelles, outils connectés'] }],
    ['svc-consulting', { en: ['Technology consulting', 'Discovery, requirements, roadmaps'], fr: ['Conseil technologique', 'Cadrage, besoins, feuilles de route'] }],
    ['svc-security', { en: ['Cybersecurity & digital trust', 'Security built into what we engineer'], fr: ['Cybersécurité et confiance numérique', 'La sécurité intégrée dès la conception'] }],
    ['ai-transformation', { en: ['AI Transformation programme', 'From diagnostic to responsible adoption'], fr: ['Programme Transformation IA', 'Du diagnostic à l’adoption responsable'] }],
  ],
};
