/* Keeps the source tag (?src=...) of the first page view and adds it to each lead link.
   Without JavaScript, the links keep src=site. Uses session storage only.
   Visit counting is in analytics.js. */
(function () {
  'use strict';
  var KEY = 'leadSrc';
  var src = '';
  try {
    var fromUrl = new URLSearchParams(window.location.search).get('src') || '';
    fromUrl = fromUrl.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 20);
    if (fromUrl) {
      src = fromUrl;
      try { window.sessionStorage.setItem(KEY, src); } catch (e1) {}
    } else {
      try { src = window.sessionStorage.getItem(KEY) || ''; } catch (e2) {}
    }
  } catch (e) {}
  if (!src) { src = 'site'; }

  var links = document.querySelectorAll('a[data-lead]');
  for (var i = 0; i < links.length; i++) {
    try {
      var url = new URL(links[i].getAttribute('href'));
      url.searchParams.set('src', src);
      links[i].setAttribute('href', url.toString());
    } catch (e3) {}
  }

  /* The 404 page has a <base> tag, so "#main" would go to the home page.
     Point the skip link at this page instead. */
  if (document.querySelector('base')) {
    var skip = document.querySelector('a.skip');
    if (skip) { skip.setAttribute('href', window.location.pathname + window.location.search + '#main'); }
  }
})();
