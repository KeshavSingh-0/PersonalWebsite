/* =====================================================================
   site.js: builds the header, contact footer and page bodies from js/content.js.
   You shouldn't need to edit this file. Edit content.js instead.
   Each inner page is an empty <main id="app"> with <body data-page="...">.
   The home page and 404 page have <div id="masthead"> and <div id="contact"> slots.
   ===================================================================== */
(function () {
  var S = window.SITE;
  var page = document.body.dataset.page || '';
  var app = document.getElementById('app');

  var LOGO = '<svg viewBox="0 0 40 40"><path class="ink" d="M8 36h24M12 36v-4h16v4M20 32L14 18L28 9M28 9l4-2M28 9l3 3"/><circle cx="20" cy="32" r="2.5" class="ink"/><circle cx="14" cy="18" r="2.2" class="ink"/></svg>';

  // Same order as the labels around the arm on the home page, left to right.
  var NAV = [
    { key: 'interests',   href: '/interests/',   label: 'Interests' },
    { key: 'experiences', href: '/experiences/', label: 'Experiences' },
    { key: 'projects',    href: '/projects/',    label: 'Projects' },
    { key: 'research',    href: '/research/',    label: 'Research' },
    { key: 'photos',      href: '/photos/',      label: 'Photos' },
    { key: 'resume',      href: '/resume.pdf',   label: 'Resume' }
  ];

  var ICON_GITHUB = '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  var ICON_LINKEDIN = '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><rect width="16" height="16" rx="2.5" fill="currentColor"/><g fill="#fbfaf7"><circle cx="4" cy="4" r="1.3"/><rect x="2.7" y="6.3" width="2.6" height="7"/><path d="M6.9 6.3h2.5v1c.4-.7 1.3-1.2 2.5-1.2 2.1 0 2.7 1.3 2.7 3.2v4h-2.6V9.6c0-.8-.1-1.7-1.1-1.7s-1.2.8-1.2 1.7v3.7H6.9z"/></g></svg>';

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function sampleClass(todo) { return todo ? ' class="sample"' : ''; }

  // A collapsible box. The id goes on the <details> so a link to it can open it.
  function box(id, cls, summary, body) {
    return '<details class="box' + (cls || '') + '"' + (id ? ' id="' + esc(id) + '"' : '') + '>' +
      '<summary>' + summary + '</summary>' +
      '<div class="body">' + body + '</div>' +
      '</details>';
  }

  // A grid of photos with captions underneath. Each photo can link to the entry it belongs to.
  // Without a src it's a grey placeholder box.
  function photoGrid(list, cls) {
    if (!list || !list.length) return '';
    return '<div class="' + cls + '">' + list.map(function (p) {
      var img = p.src
        ? '<img src="' + esc('/' + p.src) + '" alt="' + esc(p.alt || p.caption || '') + '" loading="lazy">'
        : '<span class="ph" style="height:' + (p.height || 160) + 'px"></span>';
      var media = p.link ? '<a href="' + esc(p.link) + '">' + img + '</a>' : img;
      var cap = p.caption ? '<figcaption' + sampleClass(p.todo) + '>' + esc(p.caption) + '</figcaption>' : '';
      return '<figure>' + media + cap + '</figure>';
    }).join('') + '</div>';
  }

  // Timeline entry: { id, when, title, detail, todo }. Each one is a box that opens to show its detail.
  function timeline(items) {
    return '<ul class="tl">' + items.map(function (it) {
      var summary = '<span class="when">' + esc(it.when) + '</span><b>' + esc(it.title) + '</b>';
      var body = it.detail
        ? '<p' + (it.todo ? ' class="sample"' : '') + '>' + it.detail + '</p>'
        : '';
      return '<li>' + box(it.id, '', summary, body) + '</li>';
    }).join('') + '</ul>';
  }

  // One project: a box with its name and dates showing, and everything else behind it.
  function projectBlock(p) {
    var links = (p.links || []).length
      ? '<p class="meta">' + p.links.map(function (l) {
          return '<a href="' + esc(l.href) + '">' + esc(l.label) + '</a>';
        }).join(' · ') + '</p>'
      : '';
    var sections = (p.sections || []).map(function (s) {
      var heading = s.heading ? '<h3>' + esc(s.heading) + '</h3>' : '';
      var body = s.video
        ? '<a class="video" style="background-image:url(\'' + esc('/' + s.video) + '\')" aria-label="Play demo video"></a>'
        : '<p' + sampleClass(s.todo) + '>' + s.body + '</p>';
      var caption = s.caption ? '<p class="meta">' + esc(s.caption) + '</p>' : '';
      return heading + body + caption;
    }).join('');
    var summary = '<h2>' + esc(p.name) + '</h2>' +
      '<p class="meta">' + esc(p.when) + (p.tools ? ' · ' + p.tools : '') + '</p>';
    var body = '<p class="blurb">' + p.summary + '</p>' +
      links +
      photoGrid(p.photos, 'figs') +
      sections;
    return box(p.slug, ' project', summary, body);
  }

  // ---------- header and contact footer (same on every page) ----------
  function header(current) {
    return '<header>' +
      '<a class="home" href="/">' + LOGO + esc(S.name) + '</a>' +
      '<nav>' + NAV.map(function (n) {
        return '<a href="' + n.href + '"' + (n.key === current ? ' aria-current="page"' : '') + '>' + n.label + '</a>';
      }).join('') +
      '<button type="button" class="theme" data-theme-toggle>Dark</button></nav>' +
      '</header>';
  }

  function contact() {
    // The phone is stored base64-encoded (see js/content.js), so simple scrapers reading the HTML miss it.
    var number = '';
    try { number = S.phone ? atob(S.phone) : ''; } catch (e) { number = ''; }
    var digits = number.replace(/\D/g, '');
    var phone = number
      ? '<a href="tel:+1' + esc(digits) + '">' + esc(number) + '</a>'
      : '<span class="sample">phone number</span>';
    return '<footer class="contact">' +
      '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a>' +
      '<span class="dot">·</span>' + phone +
      '<span class="dot">·</span>' +
      '<a class="icon-link" href="' + esc(S.github) + '" aria-label="GitHub">' + ICON_GITHUB + '</a>' +
      '<a class="icon-link" href="' + esc(S.linkedin) + '" aria-label="LinkedIn">' + ICON_LINKEDIN + '</a>' +
      '</footer>';
  }

  // ---------- page bodies ----------
  var pages = {
    interests: function () {
      var i = S.interests;
      var outside = i.outside.map(function (o) {
        var text = esc(o.text);
        return '<li>' + (o.link ? '<a href="' + esc(o.link) + '">' + text + '</a>' : text) + '</li>';
      }).join('');
      return '<h1>Interests</h1>' +
        '<p>' + i.intro + '</p>' +
        photoGrid(i.photos, 'thumbs') +
        '<h2>Outside of Work</h2><ul>' + outside + '</ul>' +
        '<h2>Currently</h2><p' + sampleClass(i.currently.todo) + '>' + i.currently.text + '</p>';
    },

    experiences: function () {
      return '<h1>Experiences</h1>' +
        '<p class="meta">Where I\'ve worked, studied, and led.</p>' +
        '<nav class="jump" aria-label="Jump to a section">' +
          '<a href="#experience">Experience</a>' +
          '<a href="#education">Education</a>' +
          '<a href="#leadership">Leadership</a>' +
          '<a href="#awards">Awards</a>' +
        '</nav>' +
        '<section id="experience"><h2>Experience</h2>' + timeline(S.experience) + '</section>' +
        '<section id="education"><h2>Education</h2>' + timeline(S.education) + '</section>' +
        '<section id="leadership"><h2>Leadership</h2>' + timeline(S.leadership) + '</section>' +
        '<section id="awards"><h2>Awards</h2>' + timeline(S.awards) + '</section>';
    },

    projects: function () {
      var jump = S.projects.map(function (p) {
        return '<a href="#' + esc(p.slug) + '">' + esc(p.name) + '</a>';
      }).join('');
      return '<h1>Projects</h1>' +
        '<p class="meta">Things I\'ve built.</p>' +
        '<nav class="jump" aria-label="Jump to a project">' + jump + '</nav>' +
        S.projects.map(projectBlock).join('');
    },

    research: function () {
      var r = S.research;
      return '<h1>Research</h1>' +
        '<p class="meta">' + esc(r.meta) + '</p>' +
        '<p' + sampleClass(r.todo) + '>' + r.body + '</p>' +
        photoGrid(r.photos, 'figs');
    },

    photos: function () {
      return '<h1>Photos</h1>' +
        '<p class="meta">Click a photo to jump to the part of the site it belongs to.</p>' +
        photoGrid(S.collage, 'collage');
    }
  };

  // Open the box a link points at (a project, entry or award) and scroll to it.
  // Links from the photos page and the jump menus rely on this.
  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id ? document.getElementById(id) : null;
    if (!el) return;
    var box = el.tagName === 'DETAILS' ? el : el.closest('details');
    if (box) box.open = true;
    el.scrollIntoView();
  }

  // ---------- render ----------
  if (app && pages[page]) {
    app.innerHTML = header(page) + pages[page]() + contact();
  }

  // Home page and 404 page slots: the masthead and the contact footer.
  var masthead = document.getElementById('masthead');
  if (masthead) masthead.outerHTML = header('');
  var footerSlot = document.getElementById('contact');
  if (footerSlot) footerSlot.outerHTML = contact();

  if (window.themeLabels) window.themeLabels();

  openFromHash();
  window.addEventListener('hashchange', openFromHash);
})();
