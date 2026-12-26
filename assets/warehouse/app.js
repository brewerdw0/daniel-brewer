/* The warehouse: six numbers shown on a building. The page reads fully without this file, with pictures; the 3D is only fetched when it is wanted. */
(function () {
  'use strict';
  var me = document.currentScript.src.replace(/app\.js.*$/, ''), $ = function (i) { return document.getElementById(i); }, data = JSON.parse($('scene-data').textContent), picks = [].slice.call(document.querySelectorAll('.pick')), img = document.querySelector('.still'), v = null, busy = false, at = data.views[0].id;
  function say(t) { $('say').textContent = t; }
  function find(id) { return data.views.find(function (q) { return q.id === id; }); }
  function still(id) { var x = find(id); if (x) { img.src = me + id + '.webp'; img.alt = x.alt; } }
  function doors(x) { v.doors(x); $('doors').setAttribute('aria-pressed', String(!!x)); $('doors').textContent = x ? 'Close the doors' : 'Open the doors'; }
  function label() { $('roof').textContent = $('roof').getAttribute('aria-pressed') === 'true' ? 'Put the roof back' : 'Lift the roof'; }
  function go(id, cut) { at = id; if ($('views').value !== id) { $('views').value = id; } var x = find(id); if (!v) { still(id); return; } if (x.doors != null && v.open !== x.doors) { doors(x.doors); } v.view(id, cut); $('roof').setAttribute('aria-pressed', String(!!x.noRoof)); label(); }
  function open(b, on) { b.setAttribute('aria-expanded', String(on)); $(b.getAttribute('aria-controls')).hidden = !on; }
  picks.forEach(function (b) { b.addEventListener('click', function () { var was = b.getAttribute('aria-expanded') === 'true'; picks.forEach(function (p) { open(p, false); }); if (was) { go(data.views[0].id); return; } open(b, true); go(b.dataset.view); if (matchMedia('(max-width: 61.99rem)').matches) { document.querySelector('.yd-stage').scrollIntoView({ behavior: 'smooth', block: 'start' }); } }); });
  /* the model is stored zipped: 4 MB in place of 19 */
  async function model(tell) { var r = await fetch(data.model); if (!r.ok) { throw new Error('model'); } var n = +r.headers.get('content-length') || data.megabytes * 1e6, got = 0, p = r.body.pipeThrough(new TransformStream({ transform: function (c, k) { got += c.length; tell(Math.min(.98, got / n)); k.enqueue(c); } })).pipeThrough(new DecompressionStream('gzip')); return URL.createObjectURL(new Blob([await new Response(p).arrayBuffer()], { type: 'model/gltf-binary' })); }
  async function boot() {
    if (busy || v) { return; } busy = true; $('open').hidden = true; $('load').hidden = false; $('bar').hidden = false; $('loadtext').textContent = 'Loading the building'; var u = '';
    try {
      if (!document.createElement('canvas').getContext('webgl2') || !window.DecompressionStream) { throw new Error('This browser cannot draw 3D.'); }
      var both = await Promise.all([import(me + 'viewer.js'), model(function (p) { $('bar').value = p; if (p > .97) { $('loadtext').textContent = 'Setting up the light'; } })]); u = both[1]; $('view').hidden = false; $('view').style.opacity = 0;
      v = await both[0].start({ canvas: $('view'), overlay: $('lines'), data: data, modelUrl: u, onLost: function () { img.style.visibility = ''; $('view').hidden = $('tools').hidden = true; $('lines').replaceChildren(); v = null; busy = false; $('open').hidden = false; say('The 3D view stopped. Press the button to start it again.'); } });
      $('views').innerHTML = data.views.map(function (x) { return '<option value="' + x.id + '">' + x.name + '</option>'; }).join(''); go(at, true); $('load').hidden = true; $('view').style.opacity = ''; img.style.visibility = 'hidden'; $('tools').hidden = false; window.READY = v; say('The 3D building is ready.');
    } catch (e) { console.warn('warehouse', e.message); $('view').hidden = true; $('load').hidden = false; $('bar').hidden = true; $('loadtext').textContent = '3D did not start here. The six numbers still work, with pictures.'; busy = false; v = null; still(at); }
    if (u) { URL.revokeObjectURL(u); }
  }
  $('open').addEventListener('click', boot); $('views').addEventListener('change', function (e) { picks.forEach(function (p) { open(p, p.dataset.view === e.target.value); }); go(e.target.value); });
  $('doors').addEventListener('click', function () { doors(v.open > .5 ? 0 : 1); }); $('roof').addEventListener('click', function () { var on = $('roof').getAttribute('aria-pressed') !== 'true'; $('roof').setAttribute('aria-pressed', String(on)); v.roof(!on); label(); });
  $('hour').value = data.light.hour; $('hour').addEventListener('input', function (e) { v.light(+e.target.value); }); $('hour').addEventListener('change', function () { v.relight(); });
  $('weight').textContent = data.megabytes + ' MB download'; $('open').hidden = false;
  /* computers start on their own once the page has settled; phones and slow lines wait to be asked */
  var c = navigator.connection || {}; if (matchMedia('(hover: hover) and (pointer: fine) and (min-width: 62rem)').matches && !c.saveData && !/2g|3g/.test(c.effectiveType || '') && !/[?&]wait/.test(location.search)) { addEventListener('load', function () { setTimeout(boot, 500); }); }
})();
