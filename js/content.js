/* =====================================================================
   content.js: everything on the site that you edit lives here.

   ADD A PHOTO
     1. Put the image anywhere in assets/ (for example assets/projects/arm/fig1.jpg).
     2. Add one line to the photos list of whatever it belongs to:
          { src: 'assets/projects/arm/fig1.jpg', caption: 'what it shows', alt: 'short description' }
     Photos work on timeline entries, projects, research, about, and the gallery.

   ADD AN ENTRY
     Copy an existing { ... } block, change the text, and keep the commas.

   NOTES
     - src paths are relative to the site root (assets/..., never ../).
     - Text fields accept simple HTML: <b>, <i>, <a href="...">.
     - todo: true marks placeholder text. It shows in grey italics; remove it once
       the real text is in.
     - Timeline and project lists are newest first.
   ===================================================================== */
window.SITE = {
  name: 'Keshav Singh',
  email: 'ks62852@my.utexas.edu',
  github: 'https://github.com/KeshavSingh-0',
  linkedin: 'https://www.linkedin.com/in/keshav-us-singh',

  /* ---------- About ---------- */
  about: {
    intro: "I grew up as a curious kid who found a lot of fun trying to get numbers to tell a nice story. Old habits die hard, and now I'm doing that with code and data. I like to build things that are just complicated enough to be interesting, but not so complicated that they need a manual to use. I also like to write about the things I learn, which is how this page came to be.",
    photos: [],
    outside: [
      { text: 'long road trips across the country' },
      { text: "film photography, a habit I can't quite justify financially", link: 'photos.html' },
      { text: 'sourdough, an ongoing and mostly losing battle' },
      { text: 'trivia, which my roommates have asked me to stop talking about' },
    ],
    currently: { text: 'building: … · reading: … · fixing: …', todo: true },
  },

  /* ---------- Experience page: three timelines ---------- */
  experience: [
    {
      when: 'dec 2026 – now',
      title: 'research appointment, single-cell CNV project',
      detail: "Dr. Zheng Xia's lab · two-month paid appointment",
      photos: [],
    },
    {
      when: 'aug 2025 – apr 2026',
      title: 'data science intern, Bedrock Data Solutions',
      detail: 'one or two lines on what you did',
      todo: true,
      photos: [
        { src: 'assets/about/experience/bedrock.jpeg', alt: 'Bedrock Data Solutions' },
      ],
    },
    {
      when: 'summer 2025',
      title: 'AI/ML intern, American Tenet',
      detail: 'one or two lines on what you did',
      todo: true,
      photos: [
        { src: 'assets/about/experience/american-tenet.jpg', alt: 'American Tenet' },
      ],
    },
    {
      when: 'oct 2024 – may 2025',
      title: 'math and computer science tutor, Hill Country College Prep',
      detail: 'one or two lines on what you did',
      todo: true,
      photos: [
        { src: 'assets/about/experience/tutor.jpeg', alt: 'Tutoring at Hill Country College Prep' },
      ],
    },
  ],

  /* ---------- Education ----------
     Shown two ways: as coloured boxes beside the experience list (clicking one jumps
     to the Education section), and in full in that section.
     theme:   'ut' = UT burnt orange and white, 'hc' = Hill Country blue
     current: true adds an "in progress" tag */
  education: [
    {
      theme: 'ut',
      current: true,
      school: 'UT Austin',
      when: 'aug 2026 – may 2030 (expected)',
      title: 'The University of Texas at Austin',
      detail: 'B.S. Computer Science, minor in robotics. Robotics Honors program, focused on machine learning and data visualization.',
      photos: [
        { src: 'assets/about/education/UTtower.jpeg', caption: 'UT Austin tower', alt: 'The UT Austin tower' },
      ],
    },
    {
      theme: 'hc',
      school: 'Hill Country Prep',
      when: 'aug 2022 – may 2026',
      title: 'Hill Country College Preparatory High School',
      detail: 'Valedictorian. 4.0 GPA, ranked 1st of 41. Robotics and data-science projects, competitions, and clubs.',
      photos: [
        { src: 'assets/about/education/hill-country.jpg', alt: 'Hill Country College Prep' },
      ],
    },
  ],

  leadership: [
    {
      when: 'aug 2022 – may 2026',
      title: 'president, DADS Robotics (#3 & #10518)',
      detail: 'Grew the team from 7 to nearly 100 members. Led robot design and match strategy, contributing to BEST State 2nd place and qualification for the FRC World Championship.',
      photos: [
        { src: 'assets/about/leadership/dads.jpeg', alt: 'DADS Robotics team' },
      ],
    },
    {
      when: '2023 – present',
      title: 'president, Math Honor Society',
      detail: 'Coordinated local and regional math competition prep and peer tutoring. Secured funding and ran outreach with partner groups.',
      photos: [
        { src: 'assets/about/leadership/mualphatheta.jpg', alt: 'Math Honor Society' },
      ],
    },
    {
      when: '2023 – present',
      title: 'vice-president, Rocketry Club',
      detail: 'Co-founded the rocketry team and led sensor systems, control code, and flight-data pipelines. Guided the team to about 120th nationally while setting up engineering and safety procedures.',
      photos: [
        { src: 'assets/about/leadership/rockets.jpg', alt: 'Rocketry Club' },
      ],
    },
    {
      when: '2023 – present',
      title: 'vice-president, National Honor Society',
      detail: 'Led community outreach and helped establish the Math and Presentation Centers after district funding cuts.',
      photos: [
        { src: 'assets/about/leadership/nhs.jpg', alt: 'National Honor Society' },
      ],
    },
  ],

  awards: [
    {
      when: '2026',
      title: 'champion, Congressional App Challenge',
      photos: [{ src: 'assets/about/awards/cac26.jpg', alt: 'Congressional App Challenge 2026' }],
    },
    {
      when: '2025',
      title: 'champion, Congressional App Challenge',
      photos: [{ src: 'assets/about/awards/cac25.jpg', alt: 'Congressional App Challenge 2025' }],
    },
    {
      when: '2024',
      title: 'world championship qualifier, FIRST Robotics',
      photos: [{ src: 'assets/about/awards/frcworlds.jpg', alt: 'FIRST Robotics World Championship' }],
    },
  ],

  /* ---------- Research page ---------- */
  research: {
    meta: "what I'm working on in the lab.",
    body: "a few sentences on the question, the data, and what you've found so far. the single-cell CNV project with Dr. Zheng Xia's lab goes here.",
    todo: true,
    photos: [],
  },

  /* ---------- Projects ----------
     Each project gets its own detail section on project.html#<slug>.
     sections: [{ heading, body }] or [{ heading, video: 'assets/...mp4 or poster.jpg' }]
     photos:   the first photo is shown large, the rest as thumbnails.
     links:    [{ label, href }]  (add your repo or demo here) */
  projects: [
    {
      slug: 'desktop-robot-arm',
      name: 'desktop robot arm',
      when: '2026',
      tools: '<span class="sample">role · tools used</span>',
      summary: '<span class="sample">wiring, control code, and calibration</span>',
      photos: [
        {
          src: 'assets/projects/desktop-robot-arm/fig1.jpg',
          caption: 'fig. 1 · the arm with its controller',
          alt: 'Robot arm on a desk with a controller',
        },
      ],
      sections: [
        { heading: 'the problem', body: 'two or three sentences on what you set out to do and why.', todo: true },
        { heading: 'what I built', body: 'what you did yourself: wiring, control code, calibration. links to code go inline, like <u>this</u>.', todo: true },
        { heading: 'demo', video: 'assets/projects/desktop-robot-arm/fig1.jpg', caption: 'fig. 2 · demo clip. only a still image loads until you tap play.' },
        { heading: 'what I learned', body: 'one honest paragraph, including what went wrong.', todo: true },
      ],
      links: [],
    },
    {
      slug: 'tempo',
      name: 'Tempo',
      when: '2025',
      tools: 'Python · FastAPI · React · SQLite',
      summary: 'A study-rhythm tracker that shows how long you actually focus versus how long you think you focus.',
      sections: [
        {
          body: "A study-rhythm tracker that watches how long you actually focus versus how long you think you focus. Won 2nd place at HackTX. The honest insight: most people overestimate their focus by about 40%, and the app gently calls them on it.",
        },
      ],
      photos: [],
      links: [],
    },
    {
      slug: 'greenline',
      name: 'Greenline',
      when: '2024',
      tools: 'Python · scikit-learn · Pandas',
      summary: 'A model that predicts Austin bus delays from weather and time of day.',
      sections: [
        {
          body: "A small model that predicts Austin bus delays from weather and time of day. It's right about two times out of three, which is roughly two times better than my own guessing.",
        },
      ],
      photos: [],
      links: [],
    },
    {
      slug: 'marginalia',
      name: 'Marginalia',
      when: '2024',
      tools: 'Go · SQLite · CLI',
      summary: 'A command-line tool that turns e-reader highlights into a searchable archive.',
      sections: [
        {
          body: "A command-line tool that pulls every highlight out of my e-reader and turns them into a searchable archive. Built it because I kept losing good quotes. Now I lose them in a much more organized way.",
        },
      ],
      photos: [],
      links: [],
    },
    {
      slug: 'dormcast',
      name: 'Dormcast',
      when: '2023',
      tools: 'JavaScript · Node.js · Raspberry Pi',
      summary: "A tiny site that tells my dorm floor whether the laundry machines are free.",
      sections: [
        {
          body: "My first real project: a tiny site that tells my dorm floor whether the laundry machines are free. Sensors were duct tape and hope, but it worked, and people actually used it.",
        },
      ],
      photos: [],
      links: [],
    },
  ],

  /* ---------- Photos page gallery ----------
     Add photos here. Entries without a src show as a grey placeholder box. */
  gallery: [
    { src: 'assets/projects/desktop-robot-arm/fig1.jpg', caption: 'robot arm, 2026', alt: 'Robot arm' },
    { height: 220, caption: 'caption', todo: true },
    { height: 140, caption: 'caption', todo: true },
    { height: 180, caption: 'caption', todo: true },
    { height: 260, caption: 'caption', todo: true },
    { height: 150, caption: 'caption', todo: true },
    { height: 200, caption: 'caption', todo: true },
    { height: 120, caption: 'caption', todo: true },
  ],
};
