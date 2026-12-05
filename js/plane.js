/* =====================================================================
   plane.js: a paper plane as the scroll bar.
   A dotted track winds down the right edge. The track fills in behind the plane
   as you scroll. Drag the plane, or click the track, to scroll. Wheel, touch and
   keyboard scrolling still work.
   The track only appears when there is free space to its right, so it never sits
   on top of text. On narrow screens, and on pages that don't scroll, the native
   scrollbar stays. In a narrow gutter the track shrinks to fit.
   Self-contained: it adds its own styles, so pages don't need extra CSS.
   ===================================================================== */
(function () {
  if (!window.SVGPathElement) return;

  var MAX_W = 64;          // px, widest the track gets
  var MIN_GUTTER = 40;     // px of free space needed on the right before the track shows
  var CONTENT_MAX = 640;   // must match main's max-width in css/site.css
  var PAD = 20;            // must match main's side padding in css/site.css
  var GAP = 8;             // breathing room between the text and the track
  var CENTER = MAX_W / 2;
  var SWING = 13;          // px the track swings left and right
  var TURNS = 4;           // number of S-curves from top to bottom
  var SAMPLES = 400;       // resolution used to find the nearest point under the pointer

  var style = document.createElement('style');
  style.textContent =
    'html.plane-on{scrollbar-width:none}' +
    'html.plane-on::-webkit-scrollbar{display:none}' +
    '#plane-track{position:fixed;top:0;right:0;height:100vh;z-index:40;pointer-events:none}' +
    '#plane-track svg{display:block;width:100%;height:100%;overflow:visible}' +
    '#plane-track .track{fill:none;stroke:var(--track);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:0.1 9;opacity:.8}' +
    '#plane-track .done{fill:none;stroke:var(--accent);stroke-width:2.6;stroke-linecap:round;stroke-dasharray:0.1 9}' +
    '#plane-track .hit{fill:none;stroke:transparent;stroke-width:30;pointer-events:stroke;cursor:pointer;touch-action:none}' +
    '#plane-track .plane{pointer-events:auto;cursor:grab;touch-action:none}' +
    '#plane-track .plane.dragging{cursor:grabbing}' +
    '#plane-track .plane-body{fill:var(--paper);stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round}' +
    '#plane-track .plane-fold{fill:none;stroke:var(--ink);stroke-width:1.2}' +
    '@media print{#plane-track{display:none !important}}';
  document.head.appendChild(style);

  var root = document.createElement('div');
  root.id = 'plane-track';
  root.setAttribute('aria-hidden', 'true');
  root.style.display = 'none';
  root.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg">' +
      '<defs><mask id="plane-mask" x="-200%" y="-5%" width="500%" height="110%">' +
        '<path class="mask-line" fill="none" stroke="#fff" stroke-width="40"/>' +
      '</mask></defs>' +
      '<path class="track"/>' +
      '<path class="done" mask="url(#plane-mask)"/>' +
      '<path class="hit"/>' +
      '<g class="plane">' +
        '<path class="plane-body" d="M0 -16 L11 13 L0 7 L-11 13 Z"/>' +
        '<path class="plane-fold" d="M0 -16 L0 7"/>' +
      '</g>' +
    '</svg>';
  document.body.appendChild(root);

  var svg = root.querySelector('svg');
  var track = root.querySelector('.track');
  var done = root.querySelector('.done');
  var hit = root.querySelector('.hit');
  var maskLine = root.querySelector('.mask-line');
  var plane = root.querySelector('.plane');
  var paths = [track, done, hit, maskLine];

  var len = 0, samples = [];

  // Build the winding path for the current window height, and sample it for dragging.
  // The viewBox is always MAX_W wide; CSS sizes the track, and the whole drawing scales with it.
  function buildPath() {
    var H = window.innerHeight;
    var top = 16, bottom = H - 16;
    var pts = [];
    for (var i = 0; i <= 600; i++) {
      var t = i / 600;
      var y = top + (bottom - top) * t;
      var x = CENTER + SWING * Math.sin(t * TURNS * 2 * Math.PI);
      pts.push((i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1));
    }
    var d = pts.join(' ');
    paths.forEach(function (p) { p.setAttribute('d', d); });
    svg.setAttribute('viewBox', '0 0 ' + MAX_W + ' ' + H);
    len = track.getTotalLength();
    samples = [];
    for (var j = 0; j <= SAMPLES; j++) samples.push(track.getPointAtLength(len * j / SAMPLES));
  }

  // How far down the page we are, 0 to 1.
  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }

  // Put the plane at progress p, pointing along the track, with a small wobble.
  function place(p) {
    var s = len * p;
    var before = track.getPointAtLength(Math.max(0, s - 1));
    var after = track.getPointAtLength(Math.min(len, s + 1));
    var at = track.getPointAtLength(s);
    var heading = Math.atan2(after.x - before.x, -(after.y - before.y)) * 180 / Math.PI;
    var wobble = Math.sin(s / 16) * 7;
    plane.setAttribute('transform',
      'translate(' + at.x.toFixed(1) + ' ' + at.y.toFixed(1) + ') rotate(' + (heading + wobble).toFixed(1) + ')');
    maskLine.setAttribute('stroke-dasharray', s.toFixed(1) + ' ' + len.toFixed(1));
  }

  var frame = 0;
  function schedule() {
    if (!frame) frame = requestAnimationFrame(function () { frame = 0; place(progress()); });
  }

  // Scroll to progress p without the page's smooth-scroll easing, so dragging feels direct.
  function scrollTo(p) {
    var el = document.documentElement;
    var max = el.scrollHeight - window.innerHeight;
    var prev = el.style.scrollBehavior;
    el.style.scrollBehavior = 'auto';
    window.scrollTo(0, p * max);
    el.style.scrollBehavior = prev;
  }

  // The sample on the track nearest the pointer gives the scroll position.
  function progressFromPointer(clientX, clientY) {
    var m = svg.getScreenCTM();
    if (!m) return 0;
    var pt = svg.createSVGPoint();
    pt.x = clientX; pt.y = clientY;
    var q = pt.matrixTransform(m.inverse());
    var best = 0, bestD = Infinity;
    for (var i = 0; i < samples.length; i++) {
      var dx = samples[i].x - q.x, dy = samples[i].y - q.y;
      var d = dx * dx + dy * dy;
      if (d < bestD) { bestD = d; best = i; }
    }
    return best / SAMPLES;
  }

  var dragging = false;
  function drag(e) { if (dragging) scrollTo(progressFromPointer(e.clientX, e.clientY)); }
  function release() {
    dragging = false;
    plane.classList.remove('dragging');
    window.removeEventListener('pointermove', drag);
    window.removeEventListener('pointerup', release);
    window.removeEventListener('pointercancel', release);
  }
  function grab(e) {
    e.preventDefault();
    dragging = true;
    plane.classList.add('dragging');
    drag(e);
    window.addEventListener('pointermove', drag);
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
  }
  plane.addEventListener('pointerdown', grab);
  hit.addEventListener('pointerdown', grab);

  // Decide whether the track fits, and size it. This uses the window width alone, not the
  // real scrollbar, so showing or hiding the native scrollbar can't flip the result.
  function layout() {
    var fullW = window.innerWidth;
    var content = Math.min(CONTENT_MAX, fullW - 2 * PAD);
    var gutter = (fullW - content) / 2 - GAP;          // free space to the right of the text
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var show = max > 4 && gutter >= MIN_GUTTER;

    root.style.display = show ? '' : 'none';
    document.documentElement.classList.toggle('plane-on', show);
    if (!show) return;

    root.style.width = Math.min(MAX_W, Math.floor(gutter)) + 'px';
    buildPath();
    place(progress());
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', layout);
  window.addEventListener('load', layout);
  if (window.ResizeObserver) new ResizeObserver(layout).observe(document.body);
  layout();
})();
