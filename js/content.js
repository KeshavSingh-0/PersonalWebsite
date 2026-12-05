/* =====================================================================
   content.js: everything on the site that you edit lives here.

   PHOTOS
     All photos live in the gallery, grouped into albums. Each album has an id.
     Add a photo to an album:
       { src: 'assets/your/photo.jpg', caption: 'shown under the photo', alt: 'for screen readers',
         description: 'shown when someone hovers over the photo' }
     Add a new album: copy one { id, title, photos } block in `gallery`.
     Link an entry to its album with  album: 'the-album-id'  (adds a "photos →" link).

   ENTRIES
     Copy an existing { ... } block, change the text, and keep the commas.

   NOTES
     - src paths are relative to the site root (assets/..., never ../).
     - Text fields accept simple HTML: <b>, <i>, <a href="...">.
     - todo: true marks placeholder text. It shows in grey italics; remove it once
       the real text is in.
     - Timelines and project lists are newest first.
   ===================================================================== */
window.SITE = {
  name: 'Keshav Singh',
  email: 'ks62852@my.utexas.edu',
  github: 'https://github.com/KeshavSingh-0',
  linkedin: 'https://www.linkedin.com/in/keshav-us-singh',

  /* ---------- About ---------- */
  about: {
    intro: "I grew up as a curious kid who found a lot of fun trying to get numbers to tell a nice story. Old habits die hard, and now I'm doing that with code and data. I like to build things that are just complicated enough to be interesting, but not so complicated that they need a manual to use. I also like to write about the things I learn, which is how this page came to be.",
    // Spots for photos of you. Replace each with { src, caption, alt, description }.
    photos: [
      { height: 200, caption: 'photo of me', todo: true, description: 'add a photo of you here' },
      { height: 200, caption: 'photo of me', todo: true, description: 'add a photo of you here' },
      { height: 200, caption: 'photo of me', todo: true, description: 'add a photo of you here' },
    ],
    outside: [
      { text: 'long road trips across the country' },
      { text: "film photography, a habit I can't quite justify financially", link: 'photos.html' },
      { text: 'sourdough, an ongoing and mostly losing battle' },
      { text: 'trivia, which my roommates have asked me to stop talking about' },
    ],
    currently: { text: 'building: … · reading: … · fixing: …', todo: true },
  },

  /* ---------- Experience page: work timeline ---------- */
  experience: [
    {
      when: 'dec 2026 – now',
      title: 'research appointment, single-cell CNV project',
      detail: "Dr. Zheng Xia's lab · two-month paid appointment",
    },
    {
      when: 'aug 2025 – apr 2026',
      title: 'data science intern, Bedrock Data Solutions',
      detail: 'two or three lines on what you did',
      todo: true,
      album: 'bedrock',
    },
    {
      when: 'summer 2025',
      title: 'AI/ML intern, American Tenet',
      detail: 'two or three lines on what you did',
      todo: true,
      album: 'american-tenet',
    },
    {
      when: 'oct 2024 – may 2025',
      title: 'math and computer science tutor, Hill Country College Prep',
      detail: 'two or three lines on what you did',
      todo: true,
      album: 'tutoring',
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
      album: 'ut-austin',
    },
    {
      theme: 'hc',
      school: 'Hill Country Prep',
      when: 'aug 2022 – may 2026',
      title: 'Hill Country College Preparatory High School',
      detail: 'Valedictorian. 4.0 GPA, ranked 1st of 41. Robotics and data-science projects, competitions, and clubs.',
      album: 'hill-country',
    },
  ],

  /* ---------- Leadership and awards (on the experience page) ---------- */
  leadership: [
    {
      when: 'aug 2022 – may 2026',
      title: 'president, DADS Robotics (#3 & #10518)',
      detail: 'Grew the team from 7 to nearly 100 members. Led robot design and match strategy, contributing to BEST State 2nd place and qualification for the FRC World Championship.',
      album: 'dads-robotics',
    },
    {
      when: '2023 – present',
      title: 'president, Math Honor Society',
      detail: 'Coordinated local and regional math competition prep and peer tutoring. Secured funding and ran outreach with partner groups.',
      album: 'math-honor-society',
    },
    {
      when: '2023 – present',
      title: 'vice-president, Rocketry Club',
      detail: 'Co-founded the rocketry team and led sensor systems, control code, and flight-data pipelines. Guided the team to about 120th nationally while setting up engineering and safety procedures.',
      album: 'rocketry',
    },
    {
      when: '2023 – present',
      title: 'vice-president, National Honor Society',
      detail: 'Led community outreach and helped establish the Math and Presentation Centers after district funding cuts.',
      album: 'nhs',
    },
  ],

  awards: [
    { when: '2026', title: 'champion, Congressional App Challenge', album: 'awards' },
    { when: '2025', title: 'champion, Congressional App Challenge', album: 'awards' },
    { when: '2024', title: 'world championship qualifier, FIRST Robotics', album: 'awards' },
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
          description: 'the desktop robot arm: wiring, control code, calibration',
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

  /* ---------- Photos page: albums ----------
     Each album becomes a section on the photos page, and entries link to it by id.
     Hover a photo to grey it out and read its description. */
  gallery: [
    {
      id: 'robotics',
      title: 'robotics',
      photos: [
        { src: 'assets/projects/desktop-robot-arm/fig1.jpg', caption: 'robot arm, 2026', alt: 'Robot arm', description: 'the desktop robot arm: wiring, control code, calibration' },
      ],
    },
    {
      id: 'ut-austin',
      title: 'UT Austin',
      photos: [
        { src: 'assets/about/education/UTtower.jpeg', caption: 'UT Austin tower', alt: 'The UT Austin tower', description: 'B.S. Computer Science, minor in robotics, Robotics Honors' },
      ],
    },
    {
      id: 'hill-country',
      title: 'Hill Country Prep',
      photos: [
        { src: 'assets/about/education/hill-country.jpg', caption: 'Hill Country College Prep', alt: 'Hill Country College Prep', description: 'valedictorian, 4.0 GPA, ranked 1st of 41' },
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock Data Solutions',
      photos: [
        { src: 'assets/about/experience/bedrock.jpeg', caption: 'Bedrock Data Solutions', alt: 'Bedrock Data Solutions', description: 'data science intern, Aug 2025 – Apr 2026' },
      ],
    },
    {
      id: 'american-tenet',
      title: 'American Tenet',
      photos: [
        { src: 'assets/about/experience/american-tenet.jpg', caption: 'American Tenet', alt: 'American Tenet', description: 'AI/ML intern, summer 2025' },
      ],
    },
    {
      id: 'tutoring',
      title: 'tutoring',
      photos: [
        { src: 'assets/about/experience/tutor.jpeg', caption: 'tutoring at Hill Country Prep', alt: 'Tutoring at Hill Country College Prep', description: 'math and computer science tutor, Oct 2024 – May 2025' },
      ],
    },
    {
      id: 'dads-robotics',
      title: 'DADS Robotics',
      photos: [
        { src: 'assets/about/leadership/dads.jpeg', caption: 'DADS Robotics', alt: 'DADS Robotics team', description: 'president: grew the team from 7 to nearly 100 members' },
      ],
    },
    {
      id: 'math-honor-society',
      title: 'Math Honor Society',
      photos: [
        { src: 'assets/about/leadership/mualphatheta.jpg', caption: 'Math Honor Society', alt: 'Math Honor Society', description: 'president: competition prep and peer tutoring' },
      ],
    },
    {
      id: 'rocketry',
      title: 'Rocketry Club',
      photos: [
        { src: 'assets/about/leadership/rockets.jpg', caption: 'Rocketry Club', alt: 'Rocketry Club', description: 'vice-president: sensors, control code, flight data' },
      ],
    },
    {
      id: 'nhs',
      title: 'National Honor Society',
      photos: [
        { src: 'assets/about/leadership/nhs.jpg', caption: 'National Honor Society', alt: 'National Honor Society', description: 'vice-president: outreach and the Math and Presentation Centers' },
      ],
    },
    {
      id: 'awards',
      title: 'awards',
      photos: [
        { src: 'assets/about/awards/cac26.jpg', caption: 'Congressional App Challenge 2026', alt: 'Congressional App Challenge 2026', description: 'champion, 2026' },
        { src: 'assets/about/awards/cac25.jpg', caption: 'Congressional App Challenge 2025', alt: 'Congressional App Challenge 2025', description: 'champion, 2025' },
        { src: 'assets/about/awards/frcworlds.jpg', caption: 'FIRST Robotics World Championship', alt: 'FIRST Robotics World Championship', description: 'world championship qualifier, 2024' },
      ],
    },
  ],
};
