// Preserve language in shareable links, without cookies or browser storage.
function pageLanguage(fallback = 'sq') {
  const value = new URLSearchParams(location.search).get('lang');
  return ['sq', 'en', 'de'].includes(value) ? value : fallback;
}

function translatedLink(path, lang) {
  const url = new URL(path, location.href);
  const page = url.pathname.split('/').pop();
  if (page === 'index.html' && lang === 'de') return 'de.html' + url.hash;
  if (page === 'de.html' && lang !== 'de') return translatedLink('index.html', lang);
  const german = ['de.html', 'autovermietung.html', 'gebaeudereinigung.html'].includes(page);
  if (lang === (german ? 'de' : 'sq')) url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  return page + url.search + url.hash;
}

function updateLanguage(lang) {
  document.documentElement.lang = lang;
  for (const link of document.querySelectorAll('a[href]')) {
    const path = link.dataset.originalHref || link.getAttribute('href');
    if (!/^[\w-]+\.html(?:[?#]|$)/.test(path) || link.hasAttribute('hreflang')) continue;
    link.dataset.originalHref = path;
    link.setAttribute('href', translatedLink(path, lang));
  }
}
