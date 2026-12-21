/* =====================================================================
   content.js: everything on the site that you edit lives here.

   PHOTOS
     The photos page is a collage. Add a photo by adding one line to `collage`:
       { src: 'assets/your/photo.jpg', caption: 'Shown underneath', alt: 'For screen readers',
         link: '/experiences/#some-entry' }
     Clicking a photo takes people to the entry it belongs to. The link uses that
     entry's id (for example /experiences/#bedrock or /projects/#semiflow).

   ENTRIES
     Copy an existing { ... } block, change the text, and keep the commas.
     Every timeline entry, award and project has an id. Use it in photo links.

   NOTES
     - src paths start at the site root: 'assets/...' (no '../', no leading '/').
     - Text fields accept simple HTML: <b>, <i>, <u>, <a href="...">.
     - todo: true marks placeholder text. It shows in grey italics; remove it once
       the real text is in.
     - Timelines and project lists are newest first.
     - Phone is stored base64-encoded, so it isn't readable as plain text in the page
       source, and js/site.js decodes it when the footer is built. To change it, run
       `printf '%s' 'NUMBER' | base64` and paste the output. Leave it '' to show a
       grey "phone number" placeholder.
   ===================================================================== */
window.SITE = {
  name: 'Keshav Singh',
  email: 'keshav.us.singh@gmail.com',
  phone: 'NzI2LTIwMy0xMTEz',
  github: 'https://github.com/KeshavSingh-0',
  linkedin: 'https://www.linkedin.com/in/keshav-us-singh',

  /* ---------- Interests (the about page) ---------- */
  interests: {
    intro: "I grew up as a curious kid who found a lot of fun trying to get numbers to tell a nice story. Old habits die hard, and now I'm doing that with code and data. I like to build things that are just complicated enough to be interesting, but not so complicated that they need a manual to use. I also like to write about the things I learn, which is how this site came to be.",
    // Spots for photos of you. Replace each with { src, caption, alt, link }.
    photos: [
      { height: 200, caption: 'Photo of me', todo: true },
      { height: 200, caption: 'Photo of me', todo: true },
      { height: 200, caption: 'Photo of me', todo: true },
    ],
    outside: [
      { text: 'Long road trips across the country' },
      { text: "Film photography, a habit I can't quite justify financially", link: '/photos/' },
      { text: 'Sourdough, an ongoing and mostly losing battle' },
      { text: 'Trivia, which my roommates have asked me to stop talking about' },
    ],
    currently: { text: "Building a handwriting-to-LaTeX browser extension with Texas Luminescence, where I'm Chief ML Engineer. Starting in reinforcement learning with UT's DiRP group." },
  },

  /* ---------- Experiences page: work ---------- */
  experience: [
    {
      id: 'research-appointment',
      when: 'Dec 2026 – Now',
      title: 'Research Appointment, Single-Cell CNV Project',
      detail: "Just started in Dr. Zheng Xia's lab. It's a two-month paid appointment that could be extended. I'm working on deep learning models that read copy-number patterns out of single-cell RNA-seq data.",
    },
    {
      id: 'bedrock',
      when: 'Dec 2025 – Mar 2026',
      title: 'Data Science Intern, Bedrock Data Solutions',
      detail: "Remote. Most of the job was turning messy electoral and demographic records, over 5 million data points, into something a person could actually analyze. Then I built data models in proprietary software and made Python visualizations so the team could spot district-level patterns and voter file irregularities.",
    },
    {
      id: 'american-tenet',
      when: 'Summer 2025',
      title: 'AI/ML Intern, American Tenet',
      detail: "I took a UAV object-detection pipeline from a concept to a working MVP, building and testing PyTorch models and preparing the training data behind them. It reached 70%+ accuracy, and its outputs fed the motion-planning navigation. A lot of the real learning happened on live test flights with a team of 30+ engineers, debugging models in the field.",
    },
    {
      id: 'tutoring',
      when: 'Oct 2024 – May 2025',
      title: 'Math and Computer Science Tutor, Hill Country College Prep',
    },
  ],

  /* ---------- Experiences page: education ---------- */
  education: [
    {
      id: 'ut-austin',
      when: 'Aug 2026 – May 2030 (expected)',
      title: 'The University of Texas at Austin',
      detail: "B.S. Computer Science, minor in Robotics. I'm in Texas Robotics Honors and the Freshman Research Initiative, where Robot Learning was my first-choice stream.",
    },
    {
      id: 'hill-country',
      when: 'Aug 2022 – May 2026',
      title: 'Hill Country College Preparatory High School',
      detail: 'Valedictorian. 4.0 GPA, ranked 1st of 41. Robotics and data-science projects, competitions, and clubs.',
    },
  ],

  /* ---------- Experiences page: leadership ---------- */
  leadership: [
    {
      id: 'dads-robotics',
      when: 'Aug 2022 – May 2026',
      title: 'President, DADS Robotics (#3 & #10518)',
      detail: 'Grew the team from 7 to nearly 100 members. Led robot design and match strategy, contributing to BEST State 2nd place and qualification for the FRC World Championship.',
    },
    {
      id: 'math-honor-society',
      when: 'Oct 2024 – May 2026',
      title: 'Founder/President, Math Honor Society',
      detail: 'Coordinated local and regional math competition prep and peer tutoring. Secured funding and ran outreach with partner groups.',
    },
    {
      id: 'rocketry',
      when: 'Sep 2022 – May 2026',
      title: 'Vice President, Rocketry Club',
      detail: 'Co-founded the rocketry team and led sensor systems, control code, and flight-data pipelines. Guided the team to about 120th nationally while setting up engineering and safety procedures.',
    },
    {
      id: 'nhs',
      when: 'May 2025 – May 2026',
      title: 'Vice President, National Honor Society',
      detail: 'Led community outreach and helped establish the Math and Presentation Centers after district funding cuts.',
    },
  ],

  /* ---------- Experiences page: awards ---------- */
  awards: [
    { id: 'cac-2026', when: '2026', title: 'Champion, Congressional App Challenge' },
    { id: 'cac-2025', when: '2025', title: 'Champion, Congressional App Challenge', detail: "American Dynamism Tracker, a full-stack civic-tech app on Vercel and Supabase. The retrieval pipeline checks where the data comes from before it shows it to anyone. Judged on execution and civic impact." },
    { id: 'frc-2024', when: '2024', title: 'World Championship Qualifier, FIRST Robotics' },
  ],

  /* ---------- Research page ---------- */
  research: {
    meta: "What I'm working on in the lab.",
    body: "The question is how to read copy-number changes out of single-cell RNA-seq data well enough to see tumor subclones, tell malignant cells from normal ones, and maybe match a primary tumor to the cells in its metastases. My part is the deep learning side: 1D convolutional networks that learn from inferred copy-number profiles. I'm helping build those models and benchmark them against standard machine learning and transformer approaches.",
    photos: [],
  },

  /* ---------- Projects page ----------
     Each project is a section on the projects page, reached at /projects/#<slug>.
     sections: [{ heading, body, todo }] or [{ heading, video: 'assets/...mp4 or poster.jpg' }]
     photos:   shown under the summary.
     links:    [{ label, href }]  (add your repo or demo here) */
  projects: [
    {
      slug: 'eye-tracker',
      name: 'Eye Tracker',
      when: 'Dec 2026',
      tools: 'ESP32 · Arduino IDE · Python · OpenCV · pygame',
      summary: 'Look at something, and the arm goes there. A low-cost wearable eye tracker that drives a real robot arm in real time, built by a team for assistive robotics.',
      photos: [],
      sections: [
        { heading: 'The Problem', body: "If you can't use your hands, the way you point at something matters. Our goal was a wearable eye tracker cheap enough to build and good enough to aim a robot arm, not just move a cursor." },
        { heading: 'What I Built', body: "I owned the hardware and the arm. An ESP32 drives the servos through a PCA9685 driver, and I wrote the firmware for coordinated four-joint moves, so the base, shoulder, and elbow move together instead of interrupting each other. On the Python side, gaze output becomes 3D targets, goes to the ESP32 over serial, and inverse kinematics works out the joint angles. There's also a pygame controller with joint limits, stick deadzones, and a stop button, because a robot arm should always have one." },
        { heading: 'Working With a Team', body: "Teammates built the gaze model: a TinyUNet segments the pupils, and pye3d builds a 3D model of the eye to estimate where you're looking. I connected that output to the hardware and learned the whole pipeline well enough to debug it end to end." },
      ],
      links: [],
    },
    {
      slug: 'nlp-latex-parser',
      name: 'NLP LaTeX Parser',
      when: 'Oct 2026 – Present',
      tools: 'PyTorch · React · TypeScript · WXT',
      summary: 'A browser extension that turns handwritten math into clean LaTeX.',
      photos: [],
      sections: [
        { body: "I'm the Chief ML Engineer on the Texas Luminescence team building it. The model is a lightweight PyTorch sequence model, a CNN with a bidirectional GRU and CTC decoding, trained on Google Research's MathWriting dataset of handwritten math. The extension itself is built with React, TypeScript, and WXT." },
      ],
      links: [],
    },
    {
      slug: 'american-dynamism-tracker',
      name: 'American Dynamism Tracker',
      when: 'Feb 2026',
      tools: 'Vercel · Supabase · RAG',
      summary: 'A civic-tech app that checks where its information comes from before it shows it to you.',
      photos: [],
      sections: [
        { body: "A full-stack app I designed and deployed on Vercel, with Supabase as the backend. A retrieval-augmented generation (RAG) pipeline handles data authentication and source verification, so the app can point to the sources behind what it says. It won 1st place in the 2025 Congressional App Challenge." },
      ],
      links: [],
    },
    {
      slug: 'windtrace',
      name: 'WINDTRACE',
      when: 'Aug 2025',
      tools: 'YOLOv5 · Computer vision',
      summary: 'A computer vision model that finds and classifies ground features in aerial drone footage.',
      photos: [],
      sections: [
        { body: "I collected the training data myself on live field drone flights, then augmented it so the model would hold up across different terrain and lighting. The detector is a YOLOv5 model trained to spot and classify geographic ground features from above." },
      ],
      links: [],
    },
    {
      slug: 'martian-habitation-sites',
      name: 'ML-Based Identification of Martian Habitation Sites',
      when: 'May 2025',
      tools: 'Python · TensorFlow/Keras · scikit-learn',
      summary: 'Independent AP Research on whether machine learning can find places on Mars that look like habitable Earth terrain.',
      photos: [],
      sections: [
        { body: "I used an ImageNet-pretrained VGG16 to pull terrain features from NASA JPL's HiRISE images of Mars and OpenEarthMap images of Earth, then grouped them with K-means clustering. The clusters suggested 11 Martian sites that look like habitable Earth regions. I wrote up the whole thing as an APA-format paper." },
      ],
      links: [],
    },
    {
      slug: 'semiflow',
      name: 'Semiflow',
      when: 'Mar 2025',
      tools: 'Java · JavaFX',
      summary: 'An interactive particle simulator that helps students see fluid dynamics by playing with it.',
      photos: [],
      sections: [
        { body: "I built the simulation logic and the UI in Java and JavaFX. The goal was to make advanced fluid dynamics feel like something you can poke at, and the tool adapts to different skill levels. It won 1st place in the 2024 Congressional App Challenge." },
      ],
      links: [],
    },
  ],

  /* ---------- Photos page: the collage ----------
     Each photo shows under its caption and links to the entry it belongs to. */
  collage: [
    { src: 'assets/about/education/UTtower.jpeg', caption: 'The University of Texas at Austin', alt: 'The UT Austin tower', link: '/experiences/#ut-austin' },
    { src: 'assets/about/education/hill-country.jpg', caption: 'Hill Country College Prep', alt: 'Hill Country College Prep', link: '/experiences/#hill-country' },
    { src: 'assets/about/experience/bedrock.jpeg', caption: 'Bedrock Data Solutions', alt: 'Bedrock Data Solutions', link: '/experiences/#bedrock' },
    { src: 'assets/about/experience/american-tenet.jpg', caption: 'American Tenet', alt: 'American Tenet', link: '/experiences/#american-tenet' },
    { src: 'assets/about/experience/tutor.jpeg', caption: 'Tutoring at Hill Country College Prep', alt: 'Tutoring at Hill Country College Prep', link: '/experiences/#tutoring' },
    { src: 'assets/about/leadership/dads.jpeg', caption: 'DADS Robotics', alt: 'DADS Robotics team', link: '/experiences/#dads-robotics' },
    { src: 'assets/about/leadership/mualphatheta.jpg', caption: 'Math Honor Society', alt: 'Math Honor Society', link: '/experiences/#math-honor-society' },
    { src: 'assets/about/leadership/rockets.jpg', caption: 'Rocketry Club', alt: 'Rocketry Club', link: '/experiences/#rocketry' },
    { src: 'assets/about/leadership/nhs.jpg', caption: 'National Honor Society', alt: 'National Honor Society', link: '/experiences/#nhs' },
    { src: 'assets/about/awards/cac26.jpg', caption: 'Congressional App Challenge 2026', alt: 'Congressional App Challenge 2026', link: '/experiences/#cac-2026' },
    { src: 'assets/about/awards/cac25.jpg', caption: 'Congressional App Challenge 2025', alt: 'Congressional App Challenge 2025', link: '/experiences/#cac-2025' },
    { src: 'assets/about/awards/frcworlds.jpg', caption: 'FIRST Robotics World Championship', alt: 'FIRST Robotics World Championship', link: '/experiences/#frc-2024' },
  ],
};
