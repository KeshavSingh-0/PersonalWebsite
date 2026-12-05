/* =====================================================================
   theme.js: light and dark mode.
   Loaded in <head> so the right theme is set before the page paints (no flash).
   The choice is remembered in this browser. Until someone picks one, the site
   follows the system setting. Any element with data-theme-toggle flips the theme.
   ===================================================================== */
(function () {
  var KEY = 'site-theme';

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function systemTheme() {
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // Keep every toggle's label in step with the current theme.
  function labels() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.textContent = dark ? 'Light' : 'Dark';
      b.setAttribute('aria-pressed', dark ? 'true' : 'false');
    });
  }

  function apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    labels();
  }

  apply(saved() || systemTheme());

  document.addEventListener('click', function (e) {
    var toggle = e.target.closest && e.target.closest('[data-theme-toggle]');
    if (!toggle) return;
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, next); } catch (err) { /* private mode: still switches for this visit */ }
    apply(next);
  });

  window.themeLabels = labels;
})();
