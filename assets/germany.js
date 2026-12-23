// These landing pages have German source text so they also work without scripts.
const language = pageLanguage('de');
updateLanguage(language);
if (language !== 'de') {
  for (const node of document.querySelectorAll('[data-en][data-sq]')) {
    node.textContent = node.dataset[language];
  }
  document.title = document.querySelector('h1').textContent + ' | Programerat';
  document.querySelector('.switch [aria-current]').removeAttribute('aria-current');
  document.querySelector('.switch [hreflang="' + language + '"]').setAttribute('aria-current', 'page');
}
