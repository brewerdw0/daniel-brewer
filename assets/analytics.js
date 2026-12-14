/* Google Analytics 4 (property brewerhouses.com, ID G-KGM379RLNE).
   Counts page views, and counts taps on Call, Text, Email and Home value / question links, and sent on-page forms, as leads.
   Records no names, phone numbers, or form contents. */
(function () {
  'use strict';
  var ID = 'G-KGM379RLNE';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

  function where(a) {
    if (a.closest('.mobile-bar')) { return 'mobile_bar'; }
    if (a.closest('.site-header')) { return 'header'; }
    if (a.closest('.hero-full')) { return 'hero'; }
    if (a.closest('.site-footer')) { return 'footer'; }
    return 'page';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) { return; }
    var href = a.getAttribute('href') || '';
    var method = '';
    if (href.indexOf('tel:') === 0) { method = 'call'; }
    else if (href.indexOf('sms:') === 0) { method = 'text'; }
    else if (href.indexOf('mailto:') === 0) { method = 'email'; }
    else if (a.hasAttribute('data-lead')) {
      method = /offer=worth/.test(href) ? 'home_value' : 'question';
    }
    if (!method) { return; }
    gtag('event', 'generate_lead', { method: method, link_location: where(a), page_path: location.pathname });
  }, true);
})();
