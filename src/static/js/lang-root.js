// Root URL: send visitors to their saved language, else their browser language, else English.
// Visitors can always switch with the EN / FR control on every page.
(function () {
  var lang = 'en';
  try { lang = localStorage.getItem('orvx-lang') || ''; } catch (e) {}
  if (lang !== 'en' && lang !== 'fr') lang = /^fr\b/i.test(navigator.language || '') ? 'fr' : 'en';
  location.replace('/' + lang + '/' + location.search + location.hash);
})();
