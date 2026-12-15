/* Plays Daniel's YouTube videos on this site, so a visitor does not leave the page.
   A link marked data-yt="VIDEO_ID" plays in the page's video stage (data-yt-stage) if there is one,
   else in a pop-up window on the same page. Nothing loads from YouTube before the tap.
   Film index (home page): pointing at a title shows its still in the stage; a tap plays it;
   when a video ends, a card offers the next one. Without JavaScript, each link opens YouTube. */
(function () {
  'use strict';
  var YT = 'https://www.youtube-nocookie.com';
  var dialog = null;
  var stage = document.querySelector('[data-yt-stage]');
  var endCard = document.querySelector('[data-film-end]');
  var rows = Array.prototype.slice.call(document.querySelectorAll('.film-index a[data-yt]'));
  var current = rows.length ? rows[0].getAttribute('data-yt') : '';
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function frame(id, title) {
    var f = document.createElement('iframe');
    f.src = YT + '/embed/' + id + '?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=' + encodeURIComponent(location.origin);
    f.title = title || 'Video';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    return f;
  }

  function count(id, title) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'video_start', { video_id: id, video_title: title, page_path: location.pathname });
    }
  }

  function rowFor(id) {
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].getAttribute('data-yt') === id) { return rows[i]; }
    }
    return null;
  }

  function mark(id) {
    var items = document.querySelectorAll('.film-index a[data-yt], .video-list a[data-yt]');
    for (var i = 0; i < items.length; i++) {
      if (items[i].getAttribute('data-yt') === id) { items[i].setAttribute('aria-current', 'true'); }
      else { items[i].removeAttribute('aria-current'); }
    }
    var row = rowFor(id);
    var t = document.querySelector('[data-film-title]');
    var d = document.querySelector('[data-film-time]');
    if (row && t) { t.textContent = row.getAttribute('data-yt-title') || ''; }
    if (row && d) { d.textContent = row.getAttribute('data-time') || ''; }
  }

  function playing() { return !!(stage && stage.querySelector('iframe')); }

  /* Show a row's still in the stage (no video loads). */
  function showStill(row) {
    if (!stage || !row || playing()) { return; }
    var id = row.getAttribute('data-yt');
    if (id === current && stage.querySelector('.film-poster')) { return; }
    current = id;
    var a = document.createElement('a');
    a.className = 'film-poster';
    a.href = row.href;
    a.rel = 'noopener';
    a.setAttribute('data-yt', id);
    a.setAttribute('data-yt-title', row.getAttribute('data-yt-title') || '');
    var img = document.createElement('img');
    img.src = row.getAttribute('data-poster');
    img.alt = row.getAttribute('data-alt') || '';
    img.width = 960; img.height = 540;
    var ring = document.createElement('span');
    ring.className = 'film-ring';
    ring.setAttribute('aria-hidden', 'true');
    a.appendChild(img); a.appendChild(ring);
    stage.textContent = '';
    stage.appendChild(a);
    stage.classList.remove('is-swept');
    void stage.offsetWidth;
    stage.classList.add('is-swept');
    mark(id);
  }

  function listen(f) {
    function hello() {
      try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), YT); } catch (e) {}
    }
    f.addEventListener('load', function () { hello(); setTimeout(hello, 1200); setTimeout(hello, 3500); });
  }

  function playInStage(id, title) {
    function swap() {
      if (endCard) { endCard.hidden = true; }
      var f = frame(id, title);
      listen(f);
      stage.textContent = '';
      stage.classList.remove('is-swept');
      stage.appendChild(f);
      current = id;
      mark(id);
    }
    if (!calm && document.startViewTransition) { document.startViewTransition(swap); } else { swap(); }
    var r = stage.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) { stage.scrollIntoView({ block: 'center' }); }
  }

  function showEnd() {
    if (!endCard || !rows.length) { return; }
    var i = rows.indexOf(rowFor(current));
    var next = rows[(i + 1) % rows.length];
    var n = endCard.querySelector('[data-film-next]');
    var again = endCard.querySelector('[data-film-replay]');
    if (n && next) {
      n.textContent = next.getAttribute('data-yt-title') || '';
      n.href = next.href;
      n.setAttribute('data-yt', next.getAttribute('data-yt'));
      n.setAttribute('data-yt-title', next.getAttribute('data-yt-title') || '');
    }
    if (again && i > -1) {
      again.href = rows[i].href;
      again.setAttribute('data-yt', current);
      again.setAttribute('data-yt-title', rows[i].getAttribute('data-yt-title') || '');
    }
    endCard.hidden = false;
  }

  window.addEventListener('message', function (e) {
    if (e.origin !== YT || !playing() || e.source !== stage.querySelector('iframe').contentWindow) { return; }
    var data;
    try { data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (err) { return; }
    if (data && data.info && data.info.playerState === 0) { showEnd(); }
  });

  function playInDialog(id, title) {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'video-dialog';
      dialog.innerHTML = '<button type="button" class="video-close">Close</button><div class="video-stage"></div>';
      document.body.appendChild(dialog);
      dialog.querySelector('.video-close').addEventListener('click', function () { dialog.close(); });
      dialog.addEventListener('click', function (e) { if (e.target === dialog) { dialog.close(); } });
      dialog.addEventListener('close', function () { dialog.querySelector('.video-stage').textContent = ''; });
    }
    dialog.setAttribute('aria-label', title || 'Video');
    var box = dialog.querySelector('.video-stage');
    box.textContent = '';
    box.appendChild(frame(id, title));
    dialog.showModal();
  }

  for (var k = 0; k < rows.length; k++) {
    rows[k].addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { showStill(this); } });
    rows[k].addEventListener('focus', function () { showStill(this); });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-yt]') : null;
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) { return; }
    var id = a.getAttribute('data-yt') || '';
    if (!/^[\w-]{11}$/.test(id)) { return; }
    var title = a.getAttribute('data-yt-title') || '';
    if (stage) {
      e.preventDefault();
      playInStage(id, title);
    } else if (window.HTMLDialogElement) {
      e.preventDefault();
      playInDialog(id, title);
    } else {
      return;
    }
    count(id, title);
  });
})();
