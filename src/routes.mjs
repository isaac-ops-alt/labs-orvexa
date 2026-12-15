// Every public page, with its English and French URL. Adding a page = one line here
// plus its content. Keys are used everywhere links are generated, so a slug can be
// renamed in one place (add a redirect in vercel.json when you do).
export const ORIGIN = 'https://orvexalab.tech';

export const ROUTES = {
  home:              { en: '/en/',                                fr: '/fr/' },
  solutions:         { en: '/en/solutions/',                      fr: '/fr/solutions/' },
  'sol-education':   { en: '/en/solutions/education/',            fr: '/fr/solutions/education-formation/' },
  'sol-sme':         { en: '/en/solutions/small-businesses/',     fr: '/fr/solutions/pme/' },
  'sol-automotive':  { en: '/en/solutions/automotive/',           fr: '/fr/solutions/automobile/' },
  'sol-ecommerce':   { en: '/en/solutions/retail-ecommerce/',     fr: '/fr/solutions/commerce-e-commerce/' },
  services:          { en: '/en/services/',                       fr: '/fr/services/' },
  'svc-software':    { en: '/en/services/software-engineering/',  fr: '/fr/services/ingenierie-logicielle/' },
  'svc-webmobile':   { en: '/en/services/web-mobile-development/', fr: '/fr/services/developpement-web-mobile/' },
  'svc-ai':          { en: '/en/services/ai-integration/',        fr: '/fr/services/integration-ia/' },
  'svc-automation':  { en: '/en/services/business-automation/',   fr: '/fr/services/automatisation/' },
  'svc-consulting':  { en: '/en/services/technology-consulting/', fr: '/fr/services/conseil-technologique/' },
  'svc-security':    { en: '/en/services/cybersecurity/',         fr: '/fr/services/cybersecurite/' },
  'ai-transformation': { en: '/en/ai-transformation/',            fr: '/fr/transformation-ia/' },
  engagement:        { en: '/en/engagement-models/',              fr: '/fr/modeles-engagement/' },
  products:          { en: '/en/products/',                       fr: '/fr/produits/' },
  lab:               { en: '/en/lab/',                            fr: '/fr/lab/' },
  insights:          { en: '/en/insights/',                       fr: '/fr/analyses/' },
  about:             { en: '/en/about/',                          fr: '/fr/a-propos/' },
  work:              { en: '/en/work/',                           fr: '/fr/realisations/' },
  careers:           { en: '/en/careers/',                        fr: '/fr/carrieres/' },
  contact:           { en: '/en/contact/',                        fr: '/fr/contact/' },
  book:              { en: '/en/book-a-call/',                    fr: '/fr/prendre-rendez-vous/' },
  privacy:           { en: '/en/privacy/',                        fr: '/fr/confidentialite/' },
  terms:             { en: '/en/terms/',                          fr: '/fr/conditions/' },
};

export const url = (key, lang) => {
  const r = ROUTES[key];
  if (!r) throw new Error('Unknown route: ' + key);
  return r[lang];
};
export const addRoute = (key, en, fr) => { ROUTES[key] = { en, fr }; };
