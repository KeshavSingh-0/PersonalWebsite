/* =====================================================================
   site.js: builds the header, footer and page body from js/content.js.
   You shouldn't need to edit this file. Edit content.js instead.
   Each page is an empty <main id="app"> with <body data-page="...">.
   ===================================================================== */
(function () {
  var S = window.SITE;
  var ROOT = '../';                       // pages live in /pages; assets and home are one level up
  var page = document.body.dataset.page;
  var app = document.getElementById('app');

  var LOGO = '<svg viewBox="0 0 40 40"><path class="ink" d="M8 36h24M12 36v-4h16v4M20 32L14 18L28 9M28 9l4-2M28 9l3 3"/><circle cx="20" cy="32" r="2.5" class="ink"/><circle cx="14" cy="18" r="2.2" class="ink"/></svg>';

  // Same order as the labels around the arm on the home page, clockwise from top-left.
  var NAV = [
    ['about', 'about.html'],
    ['experience', 'experience.html'],
    ['projects', 'projects.html'],
    ['research', 'research.html'],
    ['photos', 'photos.html'],
    ['resume', ROOT + 'resume.pdf']
  ];

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function sampleClass(todo) { return todo ? ' class="sample"' : ''; }

  // One photo. With a description, hovering greys the photo out and shows the description.
  // Without a src, it's a grey placeholder box.
  function figure(p) {
    var media = p.src
      ? '<img src="' + esc(ROOT + p.src) + '" alt="' + esc(p.alt || p.caption || '') + '" loading="lazy">'
      : '<span class="ph" style="height:' + (p.height || 160) + 'px"></span>';
    var shade = p.description ? '<span class="shot__text">' + esc(p.description) + '</span>' : '';
    var cap = p.caption ? '<figcaption' + sampleClass(p.todo) + '>' + esc(p.caption) + '</figcaption>' : '';
    var focus = p.description ? ' tabindex="0"' : '';
    return '<figure class="shot"' + focus + '><span class="shot__frame">' + media + shade + '</span>' + cap + '</figure>';
  }

  // A row of photos inside a container with the given class.
  function photoRow(list, wrapClass) {
    if (!list || !list.length) return '';
    return '<div class="' + wrapClass + '">' + list.map(figure).join('') + '</div>';
  }

  // Link from an entry to its album on the photos page.
  function albumLink(id) {
    return id ? '<a class="more" href="photos.html#' + esc(id) + '">photos →</a>' : '';
  }

  // Timeline: { when, title, detail, todo, album }.
  function timeline(items) {
    return '<ul class="tl">' + items.map(function (it) {
      return '<li>' +
        '<div class="when">' + esc(it.when) + '</div>' +
        '<b>' + esc(it.title) + '</b>' +
        (it.detail ? '<div class="detail' + (it.todo ? ' sample' : '') + '">' + it.detail + '</div>' : '') +
        albumLink(it.album) +
        '</li>';
    }).join('') + '</ul>';
  }

  // Coloured school boxes beside the experience list. Each one links down to the Education section.
  function eduRail() {
    return '<aside class="edu-rail" aria-label="Education">' +
      '<p class="edu-rail__label">education</p>' +
      S.education.map(function (e) {
        return '<a class="edu-box edu-box--' + e.theme + '" href="#education">' +
          '<span class="edu-box__school">' + esc(e.school) + '</span>' +
          '<span class="edu-box__when">' + esc(e.when) + '</span>' +
          (e.current ? '<span class="edu-box__tag">in progress</span>' : '') +
          '</a>';
      }).join('') +
      '</aside>';
  }

  // ---------- header and footer (same on every page) ----------
  function header(current) {
    return '<header>' +
      '<a class="home" href="' + ROOT + 'index.html">' + LOGO + esc(S.name) + '</a>' +
      '<nav>' + NAV.map(function (n) {
        return '<a href="' + n[1] + '"' + (n[0] === current ? ' aria-current="page"' : '') + '>' + n[0] + '</a>';
      }).join(' ') + '</nav>' +
      '</header>';
  }

  function footer() {
    return '<footer>' +
      '<a href="mailto:' + esc(S.email) + '">contact</a> · ' +
      '<a href="' + esc(S.github) + '">github</a> · ' +
      '<a href="' + esc(S.linkedin) + '">linkedin</a>' +
      '</footer>';
  }

  // ---------- page bodies ----------
  var pages = {
    about: function () {
      var a = S.about;
      var outside = a.outside.map(function (o) {
        var text = esc(o.text);
        return '<li>' + (o.link ? '<a href="' + esc(o.link) + '">' + text + '</a>' : text) + '</li>';
      }).join('');
      return '<h1>about</h1>' +
        '<p>' + a.intro + '</p>' +
        photoRow(a.photos, 'thumbs') +
        '<h2>outside of work</h2><ul>' + outside + '</ul>' +
        '<h2>currently</h2><p' + sampleClass(a.currently.todo) + '>' + a.currently.text + '</p>';
    },

    experience: function () {
      return '<h1>experience</h1>' +
        '<p class="meta">where I\'ve worked and studied.</p>' +
        '<div class="exp">' + eduRail() + '<div>' + timeline(S.experience) + '</div></div>' +
        '<section id="education"><h2>education</h2>' + timeline(S.education) + '</section>' +
        '<h2>leadership &amp; organizations</h2>' + timeline(S.leadership) +
        '<h2>awards</h2>' + timeline(S.awards);
    },

    projects: function () {
      var items = S.projects.map(function (p) {
        return '<li>' +
          '<a href="project.html#' + esc(p.slug) + '">' + esc(p.name) + '</a>' +
          '<div class="meta">' + esc(p.when) + '</div>' +
          '<p class="blurb">' + p.summary + '</p>' +
          '</li>';
      }).join('');
      return '<h1>projects</h1>' +
        '<p class="meta">things I\'ve built.</p>' +
        '<ul class="list">' + items + '</ul>';
    },

    project: function () {
      var slug = location.hash.slice(1);
      var p = S.projects.filter(function (x) { return x.slug === slug; })[0];
      if (!p) return pages.projects();

      var photos = p.photos || [];
      var links = (p.links || []).length
        ? '<p class="meta">' + p.links.map(function (l) {
            return '<a href="' + esc(l.href) + '">' + esc(l.label) + '</a>';
          }).join(' · ') + '</p>'
        : '';
      var sections = (p.sections || []).map(function (s) {
        var heading = s.heading ? '<h2>' + esc(s.heading) + '</h2>' : '';
        var body = s.video
          ? '<a class="video" style="background-image:url(\'' + esc(ROOT + s.video) + '\')" aria-label="Play demo video"></a>'
          : '<p' + sampleClass(s.todo) + '>' + s.body + '</p>';
        var caption = s.caption ? '<figcaption class="meta">' + esc(s.caption) + '</figcaption>' : '';
        return heading + body + caption;
      }).join('');

      return '<p class="meta"><a href="projects.html">← projects</a></p>' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<p class="meta">' + esc(p.when) + (p.tools ? ' · ' + p.tools : '') + '</p>' +
        links +
        (photos.length ? figure(photos[0]) : '') +
        photoRow(photos.slice(1), 'thumbs') +
        sections;
    },

    research: function () {
      var r = S.research;
      return '<h1>research</h1>' +
        '<p class="meta">' + esc(r.meta) + '</p>' +
        '<p' + sampleClass(r.todo) + '>' + r.body + '</p>' +
        photoRow(r.photos, 'thumbs');
    },

    photos: function () {
      var albums = S.gallery.map(function (al) {
        return '<section class="album" id="' + esc(al.id) + '"><h2>' + esc(al.title) + '</h2>' +
          photoRow(al.photos, 'grid') + '</section>';
      }).join('');
      return '<h1>photos &amp; video</h1>' +
        '<div class="tabs"><a href="photos.html" aria-current="page">photos</a><a href="#">video</a></div>' +
        albums;
    }
  };

  // ---------- render ----------
  var current = page === 'project' ? 'projects' : page;

  function render() {
    var build = pages[page];
    if (!build) return;
    app.innerHTML = header(current) + build() + footer();
  }

  render();
  if (page === 'project') window.addEventListener('hashchange', render);
})();
