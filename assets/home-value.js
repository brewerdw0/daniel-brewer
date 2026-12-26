/* Two-step home value request form for /home-value/.
   Step 1 asks only for the address. Step 2 asks how to reach the person.
   Sends the same data shape as assets/form.js to the same Google Apps Script, so the Contacts sheet
   keeps working with no change. The Apps Script runs only when the person presses Send,
   not when the page loads. No cookies. */
(function () {
  'use strict';
  var EXEC = 'https://script.google.com/macros/s/AKfycbx8cXafuYKPsoH83aRL3fpsP_isMKMX7i8XVT4cJR1W8i_tzeghwRSu_gthaiKWGtnU8Q/exec';
  var card = document.getElementById('request');
  var form = card && card.querySelector('form');
  if (!form) { return; }
  card.classList.add('js');

  var $ = function (id) { return document.getElementById(id); };
  var p1 = form.querySelector('[data-panel="1"]');
  var p2 = form.querySelector('[data-panel="2"]');
  var stepLabel = card.querySelector('.hv-step-label');
  var status = $('hv-status');
  var addr = $('hv-addr'), first = $('hv-first'), email = $('hv-email'), phone = $('hv-phone');
  var timing = $('hv-timing'), notes = $('hv-notes'), web = $('hv-web'), consent = $('hv-ok');
  var send = $('hv-send');

  function src() {
    try { return window.sessionStorage.getItem('leadSrc') || 'site'; } catch (e) { return 'site'; }
  }
  function say(text, isError) {
    status.textContent = text;
    status.className = 'hv-status' + (isError ? ' is-error' : '');
  }
  function step(n) {
    card.setAttribute('data-step', String(n));
    p1.hidden = n !== 1;
    p2.hidden = n !== 2;
    stepLabel.textContent = 'Step ' + n + ' of 2';
    say('');
    (n === 1 ? addr : first).focus();
  }

  /* Without JavaScript the whole form shows at once and posts nowhere; the noscript link covers that case.
     With JavaScript, start at step 1. */
  p2.hidden = true;

  /* A link like /home-value/?address=123+Main+St fills the address (for mail, QR codes and ads). */
  try {
    var pre = new URLSearchParams(window.location.search).get('address');
    if (pre) { addr.value = pre.slice(0, 200); }
  } catch (e0) {}

  /* The address typed on the home page. It stays in this browser and is used once. */
  var typed = '';
  try { typed = window.sessionStorage.getItem('hvAddress') || ''; window.sessionStorage.removeItem('hvAddress'); } catch (e5) {}

  $('hv-next').addEventListener('click', function () {
    if (addr.value.trim().length < 5) { say('Please enter the home address.', true); addr.focus(); return; }
    step(2);
    if (window.gtag) { window.gtag('event', 'home_value_step', { step: 2 }); }
  });
  addr.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); $('hv-next').click(); }
  });
  $('hv-back').addEventListener('click', function () { step(1); });
  if (typed) { addr.value = typed.slice(0, 200); step(2); say('Address: ' + addr.value); }

  function fallback(maybeSaved) {
    status.textContent = '';
    status.className = 'hv-status is-error';
    status.appendChild(document.createTextNode(maybeSaved
      ? 'Your request may not have arrived. To be sure, please '
      : 'The form did not send. Please '));
    var t = document.createElement('a'); t.href = 'tel:+17372840666'; t.textContent = 'call 737-284-0666';
    var m = document.createElement('a'); m.href = 'mailto:brewerdw0@kw.com?subject=' + encodeURIComponent('Home value range'); m.textContent = 'email Daniel';
    status.appendChild(t); status.appendChild(document.createTextNode(' or ')); status.appendChild(m);
    status.appendChild(document.createTextNode('.'));
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (p2.hidden) { $('hv-next').click(); return; }
    var f = first.value.trim(), em = email.value.trim(), ph = phone.value.trim();
    if (!f) { say('Please enter your first name.', true); first.focus(); return; }
    if (!em && !ph) { say('Please enter an email address or a phone number.', true); email.focus(); return; }
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { say('Please check your email address.', true); email.focus(); return; }
    if (ph && ph.replace(/\D/g, '').length < 10) { say('Please check your phone number. Use 10 digits.', true); phone.focus(); return; }
    if (!consent.checked) { say('Please check the box so Daniel can contact you.', true); consent.focus(); return; }

    var msg = 'Timing: ' + (timing.value || 'Not sure');
    if (notes.value.trim()) { msg += '\n' + notes.value.trim(); }
    var data = {
      firstName: f, lastName: '', email: em, phone: ph,
      area: addr.value.trim(), message: msg.slice(0, 600), website: web.value,
      goal: 'sell', timeline: 'Not sure', best: em ? 'Email' : 'Call',
      note: 'Home value range', src: src(), consent: true
    };

    send.disabled = true;
    say('Sending...');

    /* Preview copies set this flag so nothing is sent. */
    if (window.HV_PREVIEW) { setTimeout(function () { done(f, true); }, 600); return; }

    var ctrl = window.AbortController ? new AbortController() : null;
    var reached = false;
    var timer = setTimeout(function () { reached = true; if (ctrl) { ctrl.abort(); } }, 20000);
    fetch(EXEC, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data), redirect: 'follow', signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      reached = true;
      if (!r.ok) { throw new Error('http ' + r.status); }
      return r.json();
    }).then(function (res) {
      clearTimeout(timer);
      if (res && res.ok) { done(f, false); }
      else { send.disabled = false; say((res && res.error) ? String(res.error).replace(/^Error:\s*/, '') : 'The form did not send.', true); }
    }).catch(function () { clearTimeout(timer); send.disabled = false; fallback(reached); });
  });

  function done(name, preview) {
    var box = document.createElement('div');
    box.className = 'hv-done'; box.setAttribute('role', 'status');
    var h = document.createElement('h2'); h.textContent = 'Thank you, ' + name + '.';
    var a = document.createElement('p'); a.textContent = 'Daniel has your address. He will send your written value range within one business day.';
    var b = document.createElement('p'); b.textContent = preview ? 'Preview only: nothing was sent.' : 'Questions before then? Call 737-284-0666.';
    box.appendChild(h); box.appendChild(a); box.appendChild(b);
    form.replaceWith(box);
    card.querySelector('.hv-progress span').style.width = '100%';
    stepLabel.textContent = 'Sent';
    if (!preview && window.gtag) { window.gtag('event', 'generate_lead', { method: 'form', link_location: 'home_value_page', page_path: location.pathname }); }
  }
})();
