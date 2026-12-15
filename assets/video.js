/* Plays Daniel's YouTube videos on this site, so a visitor does not leave the page.
   A link marked data-yt="VIDEO_ID" plays in the page's video stage (data-yt-stage) if there is one,
   else in a pop-up window on the same page. Nothing loads from YouTube before the tap.
   Without JavaScript, the link opens the video on YouTube. */
(function () {
  'use strict';
  var dialog = null;

  function frame(id, title) {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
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

  function playInStage(stage, id, title) {
    stage.textContent = '';
    stage.appendChild(frame(id, title));
    var items = document.querySelectorAll('.video-list a[data-yt]');
    for (var i = 0; i < items.length; i++) {
      if (items[i].getAttribute('data-yt') === id) { items[i].setAttribute('aria-current', 'true'); }
      else { items[i].removeAttribute('aria-current'); }
    }
    var r = stage.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) {
      stage.scrollIntoView({ block: 'center' });
    }
  }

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

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-yt]') : null;
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) { return; }
    var id = a.getAttribute('data-yt') || '';
    if (!/^[\w-]{11}$/.test(id)) { return; }
    var title = a.getAttribute('data-yt-title') || '';
    var stage = document.querySelector('[data-yt-stage]');
    if (stage) {
      e.preventDefault();
      playInStage(stage, id, title);
    } else if (window.HTMLDialogElement) {
      e.preventDefault();
      playInDialog(id, title);
    } else {
      return;
    }
    count(id, title);
  });
})();
