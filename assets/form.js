/* On-page request form. Fills every <div data-lead-form> on the page.
   Sends the request to the same Google Apps Script that saves leads to the Contacts sheet.
   If sending fails, the visitor sees the email, text and off-site form options. No cookies. */
(function () {
  'use strict';
  var EXEC = 'https://script.google.com/macros/s/AKfycbx8cXafuYKPsoH83aRL3fpsP_isMKMX7i8XVT4cJR1W8i_tzeghwRSu_gthaiKWGtnU8Q/exec';
  var boxes = document.querySelectorAll('[data-lead-form]');
  if (!boxes.length || !window.fetch) { return; }

  function src() {
    try { return window.sessionStorage.getItem('leadSrc') || 'site'; } catch (e) { return 'site'; }
  }
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs) { if (Object.prototype.hasOwnProperty.call(attrs, k)) { n.setAttribute(k, attrs[k]); } }
    if (text) { n.textContent = text; }
    return n;
  }
  function field(form, id, label, type, opts) {
    opts = opts || {};
    var p = el('p', { 'class': 'lf-field' });
    p.appendChild(el('label', { 'for': id }, label));
    var input = type === 'textarea'
      ? el('textarea', { id: id, name: opts.name, rows: '3', maxlength: '500' })
      : el('input', { id: id, name: opts.name, type: type, maxlength: String(opts.max || 200) });
    if (opts.auto) { input.setAttribute('autocomplete', opts.auto); }
    if (opts.mode) { input.setAttribute('inputmode', opts.mode); }
    if (opts.required) { input.required = true; }
    p.appendChild(input);
    form.appendChild(p);
    return input;
  }

  Array.prototype.forEach.call(boxes, function (box, i) {
    var offer = box.getAttribute('data-offer') || '';
    var goal = box.getAttribute('data-goal') || 'explore';
    var subject = box.getAttribute('data-subject') || 'Request from brewerhouses.com';
    var needAddress = box.hasAttribute('data-address');
    var id = 'lf' + i + '-';

    var form = el('form', { 'class': 'lead-form', novalidate: '' });
    var first = field(form, id + 'first', 'First name', 'text', { name: 'firstName', auto: 'given-name', max: 100, required: true });
    var email = field(form, id + 'email', 'Email', 'email', { name: 'email', auto: 'email' });
    var phone = field(form, id + 'phone', 'Phone (optional if you gave an email)', 'tel', { name: 'phone', auto: 'tel', mode: 'tel', max: 30 });
    var address = needAddress ? field(form, id + 'addr', 'Home address', 'text', { name: 'area', auto: 'street-address', required: true }) : null;
    var message = field(form, id + 'msg', box.getAttribute('data-question') || 'Your question (optional)', 'textarea', { name: 'message' });

    /* Honeypot. People never see it. */
    var trap = el('p', { 'class': 'lf-trap', 'aria-hidden': 'true' });
    trap.appendChild(el('label', { 'for': id + 'web' }, 'Leave this empty'));
    var web = el('input', { id: id + 'web', name: 'website', type: 'text', tabindex: '-1', autocomplete: 'off' });
    trap.appendChild(web);
    form.appendChild(trap);

    var cp = el('p', { 'class': 'lf-consent' });
    var consent = el('input', { id: id + 'ok', name: 'consent', type: 'checkbox' });
    cp.appendChild(consent);
    cp.appendChild(el('label', { 'for': id + 'ok' }, 'I agree that Daniel Brewer, a Keller Williams Realty agent, may call, text, or email me about my request at the number and email I gave. Consent is not a condition of any purchase. Msg & data rates may apply. Reply STOP to opt out.'));
    form.appendChild(cp);

    var status = el('p', { 'class': 'lf-status', role: 'status', 'aria-live': 'polite' });
    var button = el('button', { type: 'submit', 'class': 'btn' }, box.getAttribute('data-button') || 'Send my request');
    form.appendChild(button);
    form.appendChild(status);

    box.textContent = '';
    box.appendChild(form);

    function fail(text) {
      status.textContent = '';
      status.className = 'lf-status lf-error';
      status.appendChild(document.createTextNode(text));
    }
    /* maybeSaved: the lead page answered, but the answer could not be read.
       The request can already be saved, so do not tell the person it failed. */
    function fallback(maybeSaved) {
      status.textContent = '';
      status.className = 'lf-status lf-error';
      status.appendChild(document.createTextNode(maybeSaved
        ? 'Your request may not have arrived. To be sure, please '
        : 'The form did not send. Please '));
      status.appendChild(el('a', { href: 'mailto:brewerdw0@kw.com?subject=' + encodeURIComponent(subject) }, 'email Daniel'));
      status.appendChild(document.createTextNode(', text '));
      status.appendChild(el('a', { href: 'tel:+17372840666' }, '737-284-0666'));
      status.appendChild(document.createTextNode(', or '));
      status.appendChild(el('a', { href: EXEC + '?src=' + encodeURIComponent(src()) + '&offer=' + encodeURIComponent(offer), rel: 'noopener' }, 'use the full form'));
      status.appendChild(document.createTextNode('.'));
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = first.value.trim(), em = email.value.trim(), ph = phone.value.trim();
      if (!f) { fail('Please enter your first name.'); first.focus(); return; }
      if (!em && !ph) { fail('Please enter an email address or a phone number.'); email.focus(); return; }
      if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { fail('Please check your email address.'); email.focus(); return; }
      if (ph && ph.replace(/\D/g, '').length < 10) { fail('Please check your phone number. Use 10 digits.'); phone.focus(); return; }
      if (address && !address.value.trim()) { fail('Please enter the home address.'); address.focus(); return; }
      if (!consent.checked) { fail('Please check the box so Daniel can contact you.'); consent.focus(); return; }

      var data = {
        firstName: f, lastName: '', email: em, phone: ph,
        area: address ? address.value.trim() : '',
        message: message.value.trim(), website: web.value,
        goal: goal, timeline: 'Not sure', best: em ? 'Email' : 'Text',
        note: subject.slice(0, 100), src: src(), consent: true
      };
      button.disabled = true;
      status.className = 'lf-status';
      status.textContent = 'Sending...';

      /* Stop waiting after 20 seconds, so the form never stays on "Sending...". */
      var ctrl = window.AbortController ? new AbortController() : null;
      var reached = false; /* true once the lead page answered, or we stopped waiting for it */
      var timer = setTimeout(function () { reached = true; if (ctrl) { ctrl.abort(); } }, 20000);

      fetch(EXEC, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(data),
        redirect: 'follow',
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        reached = true;
        if (!r.ok) { throw new Error('http ' + r.status); }
        return r.json();
      }).then(function (res) {
        clearTimeout(timer);
        if (res && res.ok) {
          var done = el('div', { 'class': 'lf-done', role: 'status' });
          done.appendChild(el('p', { 'class': 'lf-done-h' }, 'Thank you, ' + f + '. Your request is with Daniel.'));
          done.appendChild(el('p', {}, 'He will reply to you directly. You can also call 737-284-0666.'));
          box.textContent = '';
          box.appendChild(done);
          if (window.gtag) { window.gtag('event', 'generate_lead', { method: 'form', link_location: 'page_form', page_path: location.pathname }); }
        } else {
          button.disabled = false;
          fail((res && res.error) ? String(res.error).replace(/^Error:\s*/, '') : 'The form did not send.');
        }
      }).catch(function () {
        clearTimeout(timer);
        button.disabled = false;
        fallback(reached);
      });
    });
  });
})();
