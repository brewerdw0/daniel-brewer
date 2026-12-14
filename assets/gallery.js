/* Photo viewer. Any link inside [data-gallery] opens its full-size photo on the page.
   Arrow keys and swipe move between photos. Escape closes. Without JavaScript the links open the photo file. */
(function () {
  'use strict';
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-gallery] a'));
  if (!links.length) { return; }
  var at = 0, box, img, count, cap, opener, startX = null;

  function build() {
    box = document.createElement('div');
    box.className = 'lb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Photo viewer');
    box.innerHTML =
      '<button type="button" class="lb-close" aria-label="Close photos">&times;</button>' +
      '<button type="button" class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
      '<figure class="lb-fig"><img alt=""><figcaption><span class="lb-cap"></span> <span class="lb-count"></span></figcaption></figure>' +
      '<button type="button" class="lb-next" aria-label="Next photo">&#8250;</button>';
    document.body.appendChild(box);
    img = box.querySelector('img');
    cap = box.querySelector('.lb-cap');
    count = box.querySelector('.lb-count');
    box.querySelector('.lb-close').addEventListener('click', close);
    box.querySelector('.lb-prev').addEventListener('click', function () { show(at - 1); });
    box.querySelector('.lb-next').addEventListener('click', function () { show(at + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) { close(); } });
    box.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (startX === null) { return; }
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) { show(at + (dx < 0 ? 1 : -1)); }
    });
  }
  function show(i) {
    at = (i + links.length) % links.length;
    var a = links[at], t = a.querySelector('img');
    img.src = a.href;
    img.alt = t ? t.alt : '';
    cap.textContent = t ? t.alt : '';
    count.textContent = (at + 1) + ' of ' + links.length;
    var next = links[(at + 1) % links.length];
    if (next) { new Image().src = next.href; }
  }
  function open(i, from) {
    if (!box) { build(); }
    opener = from;
    show(i);
    box.classList.add('open');
    document.documentElement.classList.add('lb-lock');
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.classList.remove('open');
    document.documentElement.classList.remove('lb-lock');
    if (opener) { opener.focus(); }
  }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(i, a); });
  });
  document.addEventListener('keydown', function (e) {
    if (!box || !box.classList.contains('open')) { return; }
    if (e.key === 'Escape') { close(); }
    else if (e.key === 'ArrowRight') { show(at + 1); }
    else if (e.key === 'ArrowLeft') { show(at - 1); }
    else if (e.key === 'Tab') {
      var b = box.querySelectorAll('button'), first = b[0], last = b[b.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var all = document.querySelector('[data-gallery-open]');
  if (all) { all.addEventListener('click', function (e) { e.preventDefault(); open(0, all); }); }
})();
