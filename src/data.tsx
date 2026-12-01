export type NavItem = {
  label: string;
  href: string;
};

export type LessonArt =
  | "scratch"
  | "python"
  | "javascript"
  | "recursion"
  | "chemistry"
  | "circuit"
  | "quadratic"
  | "adjectives"
  | "adverbs";

export type Lesson = {
  number: string;
  subject: string;
  title: string;
  description: string;
  art: LessonArt;
  category: string;
  status: "coming-soon";
  statusLabel: string;
  videoUrl: string;
};

export type LessonPlan = {
  subject: string;
  title: string;
  detail: string;
  progress: "pending" | "done";
  viewUrl?: string;
};

export type Graduation = {
  label: string;
  title: string;
  field: string;
  institution: string;
  university: string;
  abbreviation: string;
  period: string;
  status: string;
  classification: string;
  description: string;
  subjectGroups: {
    title: string;
    subjects: string[];
  }[];
};

export type Credential = {
  id: string;
  organization: string;
  organizationNote?: string;
  title: string;
  detail: string;
  status: "completed" | "in-progress";
  kind: "certificate" | "simulation";
  emphasis?: "major" | "standard";
  verifyUrl?: string;
  verifyLabel?: string;
  score?: string;
  progress?: number;
};

export type Project = {
  name: string;
  category: string;
  description: string;
  stack: string[];
  href?: string;
  linkLabel?: string;
  note?: string;
};

const youtubeSearch = (topic: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(topic)}`;

export const siteData = {
  ui: {
    connectLabel: "Let's connect",
    closeMenuLabel: "Close menu",
    openMenuLabel: "Open menu",
    portraitProcessLabel: "THE PERSON BEHIND THE PROCESS",
    portraitCounter: "STEAM · TECHNOLOGY",
    curiosityNote: "Curiosity",
    curiosityNoteAccent: "first.",
    clarityNote: "Ideas made",
    clarityNoteAccent: "understandable.",
    openExternal: "Open",
    watchOnYouTube: "Explore on YouTube",
    openProject: "Open project",
    copyright: "©",
    topicCountSuffix: "TOPICS",
    completedStatus: "COMPLETED",
    inProgressStatus: "IN PROGRESS",
    progressLabel: "Progress",
    readyToDownload: "Ready to view",
    inDevelopment: "In development",
    resourceBeingPrepared: "Resource being prepared",
    downloadLessonPlan: "View lesson plan",
    verifyCredential: "Verify credential",
    viewCertificate: "View certificate",
    jobSimulationDisclaimer: "JOB SIMULATION · NOT A PROFESSIONAL CERTIFICATION",
    linkedinLabel: "LinkedIn",
    sendEmailLabel: "Send an email",
    jobsKruLabel: "JobsKru profile",
    jobsDbLabel: "JobsDB profile",
    skipToContent: "Skip to main content",
    backToTop: "BACK TO TOP",
  },
  person: {
    name: "Abhijit Ghosh",
    initials: "AG",
    role: "STEAM & Technology Educator",
    secondaryRole: "Front-End Developer",
    location: "Kolkata, India",
    availability: "Open to international relocation",
    email: "a7ghosh@gmail.com",
    linkedin: "https://linkedin.com/in/abhiwillcode",
    github: "https://github.com/abhi-ghosh",
    jobsKru: "https://jobskru.com/profile/abhiwillteach",
    jobsDb: "https://th.jobsdb.com/profiles/abhijit-ghosh-p67jmjrk3c",
    developerPortfolio: "https://abhiwillcode.vercel.app/",
    photo: "/images/abhijit-ghosh.webp",
    introVideoId: "lc_tNq0pYVQ",
    introVideoUrl: "https://youtu.be/lc_tNq0pYVQ",
  },
  navigation: [
    { label: "Teaching", href: "#teaching" },
    { label: "Lesson plans", href: "#lesson-plans" },
    { label: "Credentials", href: "#credentials" },
    { label: "Philosophy", href: "#approach" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
  ] satisfies NavItem[],
  sections: {
    introduction: {
      eyebrow: "MEET THE EDUCATOR",
      title: "A face, a voice,",
      accent: "a little context.",
      description:
        "A short introduction to my background, communication style and interest in helping students make sense of the world around them.",
      playerLabel: "INTRODUCTION / ABHIJIT GHOSH",
    },
    teaching: {
      eyebrow: "TEACHING DEMONSTRATIONS",
      title: "A closer look at",
      accent: "how I teach.",
      description:
        "A growing collection of lesson topics across computing, science, mathematics and English. Each demonstration will be published here when it is ready.",
      aside: "curiosity → clarity",
    },
    plans: {
      eyebrow: "LESSON PLANS & RESOURCES",
      title: "Thoughtful plans.",
      accent: "Clear learning.",
      description:
        "Explore the lesson plans accompanying my teaching demonstrations.",
      note: "Some resources are currently in development.",
    },
    credentials: {
      eyebrow: "QUALIFICATIONS & PROFESSIONAL DEVELOPMENT",
      title: "Training from",
      accent: "trusted names.",
      description:
        "A deliberate investment in engineering, educational technology, computing, software development and communication.",
      inProgressEyebrow: "CURRENTLY STUDYING",
      inProgressTitle: "Continuing the learning.",
    },
    philosophy: {
      eyebrow: "TEACHING PHILOSOPHY",
      title: "My teaching approach rests on",
      accent: "three principles.",
      softwareStatement:
        "Because I build software myself, I understand where early block coding ultimately leads, and I can guide students there with purpose.",
    },
    projects: {
      eyebrow: "BEYOND THE CLASSROOM",
      title: "I build apps and software too. It's on my",
      githubWord: "GitHub.",
      description: "Here are a few things I've built along the way.",
    },
    experience: {
      eyebrow: "EXPERIENCE",
      title: "What I've learned by doing.",
      languageEyebrow: "LANGUAGES",
    },
  },
  hero: {
    eyebrow: "SCIENCE · COMPUTING · HANDS-ON LEARNING",
    headline: "Making complex ideas",
    accent: "click.",
    summary:
      ", a technology and STEAM educator. My journey began in engineering: a B.Tech in Food Technology from Guru Nanak Institute of Technology (MAKAUT), built on chemistry, maths and physics. Then came tutoring, code, and a YouTube channel with 11M+ views, and I discovered my real spark is explaining things clearly. With a Duolingo English Test score of 145 (CEFR C1), I teach in confident English, and I make learning feel like play.",
    primaryCta: "Watch my introduction",
  },
  focusAreas: [
    "STEAM & educational technology",
    "Science & mathematics",
    "Computing & programming",
  ],
  cvOptions: [
    {
      label: "Download STEAM CV",
      href: "/downloads/Abhijit_Ghosh_STEAM_CV.pdf",
      filename: "Abhijit_Ghosh_STEAM_CV.pdf",
    },
    {
      label: "Download Science Teacher CV",
      href: "/downloads/Abhijit_Ghosh_Science_Teacher_CV.pdf",
      filename: "Abhijit_Ghosh_Science_Teacher_CV.pdf",
    },
  ],
  lessons: [
    {
      number: "01",
      subject: "COMPUTING",
      title: "Programming with Scratch",
      description:
        "A visual introduction to sequences, events and building a first interactive project.",
      art: "scratch",
      category: "Computing & programming",
      status: "coming-soon",
      statusLabel: "Coming soon",
      videoUrl: youtubeSearch("Scratch programming for beginners"),
    },
    {
      number: "02",
      subject: "COMPUTING",
      title: "Python Foundations",
      description:
        "A gentle path from instructions and variables to writing readable Python programs.",
      art: "python",
      category: "Computing & programming",
      status: "coming-soon",
      statusLabel: "Coming soon",
      videoUrl: youtubeSearch("Python programming fundamentals for beginners"),
    },
    {
      number: "03",
      subject: "COMPUTING",
      title: "JavaScript Foundations",
      description:
        "Explore variables, conditions and functions while learning how JavaScript brings interactive experiences to life.",
      art: "javascript",
      category: "Computing & programming",
      status: "coming-soon",
      statusLabel: "Coming soon",
      videoUrl: youtubeSearch("JavaScript fundamentals for beginners"),
    },
    {
      number: "04",
      subject: "COMPUTING",
      title: "Recursion in Programming",
      description:
        "Understand how a function can call itself to solve a problem through smaller, repeatable steps.",
      art: "recursion",
      category: "Computing & programming",
      status: "coming-soon",
      statusLabel: "Coming soon",
      videoUrl: youtubeSearch("recursion in programming explained"),
    },
    {
      number: "05",
      subject: "CHEMISTRY",
      title: "Mole Concept & Molar Mass",
      description:
        "Make the mole a useful counting unit by connecting particles, quantities and mass.",
      art: "chemistry",
      category: "Science & mathematics",
      status: "coming-soon",
      statusLabel: "Coming soon",
      videoUrl: youtubeSearch("mole concept and molar mass chemistry"),
    },
    {
      number: "06",
      subject: "PHYSICS",
      title: "Ohm's Law",
      description:
        "Connect voltage, current and resistance through one clear relationship and practical examples.",
      art: "circuit",
      category: "Science & mathematics",
      status: "coming-soon",
      statusLabel: "Coming soon",
      videoUrl: youtubeSearch("Ohm's law physics lesson"),
    },
    {
      number: "07",
      subject: "MATHEMATICS",
      title: "The Quadratic Formula",
      description:
        "Break down the formula, understand its parts and see how it connects to a parabola.",
      art: "quadratic",
      category: "Science & mathematics",
      status: "coming-soon",
      statusLabel: "Coming soon",
      videoUrl: youtubeSearch("quadratic formula mathematics lesson"),
    },
    {
      number: "08",
      subject: "ENGLISH",
      title: "Adjectives",
      description:
        "Learn how adjectives describe nouns and make sentences more vivid, precise and interesting.",
      art: "adjectives",
      category: "Language",
      status: "coming-soon",
      statusLabel: "Coming soon",
      videoUrl: youtubeSearch("English adjectives lesson for students"),
    },
    {
      number: "09",
      subject: "ENGLISH",
      title: "Adverbs",
      description:
        "Explore how adverbs describe actions and add detail about how, when or where something happens.",
      art: "adverbs",
      category: "Language",
      status: "coming-soon",
      statusLabel: "Coming soon",
      videoUrl: youtubeSearch("English adverbs lesson for students"),
    },
  ] satisfies Lesson[],
  lessonPlans: [
    {
      subject: "COMPUTING",
      title: "Programming with Scratch",
      detail: "Planned lesson resource",
      progress: "done",
      viewUrl: "https://docs.google.com/document/d/1-v3quw5mfWskh7IyVoWzbXEvigjtjGJs/edit?usp=sharing&ouid=113382315783235650114&rtpof=true&sd=true"
    },
    {
      subject: "COMPUTING",
      title: "Python Foundations",
      detail: "Planned lesson resource",
      progress: "done",
      viewUrl: "https://docs.google.com/document/d/1r2BzS7G2zxiAUcLn3uYauL1HOodmI8lz/edit?usp=sharing&ouid=113382315783235650114&rtpof=true&sd=true"
    },
    {
      subject: "COMPUTING",
      title: "JavaScript Foundations",
      detail: "Planned lesson resource",
      progress: "done",
      viewUrl: "https://docs.google.com/document/d/12JelTti4QAiWnFadx__BJtTqvfqUezNy/edit?usp=sharing&ouid=113382315783235650114&rtpof=true&sd=true"
    },
    {
      subject: "COMPUTING",
      title: "Recursion in Programming",
      detail: "Planned lesson resource",
      progress: "done",
      viewUrl: "https://docs.google.com/document/d/12iESKbGc5I_JRM0KVeL4u5WsaQdH5z9d/edit?usp=sharing&ouid=113382315783235650114&rtpof=true&sd=true"
    },
    {
      subject: "CHEMISTRY",
      title: "Mole Concept & Molar Mass",
      detail: "Lesson outline and worked examples",
      progress: "pending",
    },
    {
      subject: "PHYSICS",
      title: "Ohm's Law",
      detail: "Lesson outline and classroom activities",
      progress: "pending",
    },
    {
      subject: "MATHEMATICS",
      title: "The Quadratic Formula",
      detail: "Lesson outline and guided practice",
      progress: "pending",
    },
    {
      subject: "ENGLISH",
      title: "Adjectives",
      detail: "Lesson outline, descriptive vocabulary and guided practice",
      progress: "pending",
    },
    {
      subject: "ENGLISH",
      title: "Adverbs",
      detail: "Lesson outline, action words and sentence-building practice",
      progress: "pending",
    },
  ] as LessonPlan[],
  graduation: {
    label: "ACADEMIC DISTINCTION",
    title: "Bachelor of Technology",
    field: "Food Technology",
    institution: "Guru Nanak Institute of Technology",
    university: "Maulana Abul Kalam Azad University of Technology",
    abbreviation: "MAKAUT",
    period: "JULY 2014 - JULY 2018",
    status: "AWARDED",
    classification: "Undergraduate Degree",
    description:
      "A multidisciplinary engineering education spanning chemistry, microbiology, biochemistry, food science and process engineering. The programme combined foundational sciences with applied study in food processing, preservation, quality control, instrumentation and computing.",
    subjectGroups: [
      {
        title: "Foundational Sciences",
        subjects: [
          "Chemistry I & II",
          "Physics I",
          "Mathematics I & II",
          "Engineering Thermodynamics & Fluid Mechanics",
        ],
      },
      {
        title: "Biological & Food Sciences",
        subjects: [
          "Food Microbiology",
          "Chemistry of Food",
          "Biochemistry & Nutrition",
          "Microbial Technology & Food Biotechnology",
        ],
      },
      {
        title: "Food Engineering & Processing",
        subjects: [
          "Food Process Engineering",
          "Food Process Technology I - IV",
          "Principles of Food Preservation",
          "Food Packaging Technology",
        ],
      },
      {
        title: "Computing & Technical Systems",
        subjects: [
          "Basic Computation & Principles of Computer Programming",
          "Data Structure and Algorithm",
          "Numerical Methods",
          "Process Instrumentation and Control",
        ],
      },
    ],
  } satisfies Graduation,
  credentials: [
    {
      id: "ucsd-ct",
      organization: "UC SAN DIEGO",
      organizationNote: "University of California, San Diego",
      title: "Computational Thinking & Block Programming in K-12 Education",
      detail: "6-course programme · November 2026",
      status: "completed",
      kind: "certificate",
      emphasis: "major",
      verifyUrl: "https://coursera.org/share/a4776aafcd45e4bed6dbbd8c7571e8db",
    },
    {
      id: "raspberry-scratch",
      organization: "RASPBERRY PI FOUNDATION",
      organizationNote: "Educational Computing",
      title: "Support Kids' Projects: Programming with Scratch",
      detail: "November 2026",
      status: "completed",
      kind: "certificate",
      emphasis: "major",
      verifyUrl:
        "/credentials/Abhijit_Ghosh_Scratch_Certificate_RaspberryPiFoundation.pdf",
      verifyLabel: "View certificate",
    },
    {
      id: "vex-go",
      organization: "VEX ROBOTICS · VEX PD+",
      title: "VEX GO Educator Certification",
      detail: "November 2026",
      status: "completed",
      kind: "certificate",
      emphasis: "major",
      verifyUrl:
        "https://pd.vex.com/certificate-validation?userID=93527&certID=38&code=1e0198577e91ed63b0f0f82e7dfd967d",
    },
    {
      id: "vex-123",
      organization: "VEX ROBOTICS · VEX PD+",
      title: "VEX 123 Educator Certification",
      detail: "November 2026",
      status: "completed",
      kind: "certificate",
      emphasis: "major",
      verifyUrl:
        "https://pd.vex.com/certificate-validation?userID=93527&certID=40&code=1e0198577e91ed63b0f0f82e7dfd967d",
    },
    {
      id: "meta-frontend",
      organization: "META",
      title: "Meta Front-End Developer Professional Certificate",
      detail: "9-course programme · April 2026",
      status: "completed",
      kind: "certificate",
      emphasis: "major",
      verifyUrl: "https://coursera.org/share/e899f743ca4ba81dc49583ec917b86e8",
    },
    {
      id: "meta-python",
      organization: "META",
      title: "Programming in Python",
      detail: "November 2026",
      status: "completed",
      kind: "certificate",
      emphasis: "major",
      verifyUrl: "https://coursera.org/share/bc14a5ad799b3e01d33957e7a216ddda",
    },
    {
      id: "google-ai",
      organization: "GOOGLE",
      title: "Google AI Professional Certificate",
      detail: "8-course programme · November 2026",
      status: "completed",
      kind: "certificate",
      emphasis: "major",
      verifyUrl: "https://coursera.org/share/bcadcea4e155dd30b9aa7ec6a764527e",
    },
    {
      id: "duolingo-english",
      organization: "DUOLINGO ENGLISH TEST",
      title: "English Proficiency Test",
      detail: "Score 145 · Advanced · CEFR C1",
      status: "completed",
      kind: "certificate",
      emphasis: "major",
      verifyUrl: "http://certs.duolingo.com/0s0suo78jl1ja56s",
      verifyLabel: "Verify result",
    },
    {
      id: "scrimba-ts",
      organization: "SCRIMBA · COURSERA",
      title: "Learn TypeScript",
      detail: "September 2026",
      status: "completed",
      kind: "certificate",
      verifyUrl: "https://coursera.org/share/f709399a04fa80a916076854f7b619a2",
    },
    {
      id: "scrimba-tailwind",
      organization: "SCRIMBA · COURSERA",
      title: "Learn Tailwind CSS",
      detail: "February 2026",
      status: "completed",
      kind: "certificate",
      verifyUrl: "https://coursera.org/share/55e172922616cfddba459f8694761fca",
    },
    {
      id: "forage-datacom",
      organization: "FORAGE · DATACOM",
      title: "Software Development Job Simulation",
      detail: "Score 10/10 · October 2026 · Job simulation",
      score: "10/10",
      status: "completed",
      kind: "simulation",
      verifyUrl:
        "https://www.theforage.com/completion-certificates/gCW7Xki5Y3vNpBmnn/L3NcyCoAjLno9d3T9_gCW7Xki5Y3vNpBmnn_6ac6225f4b1a13b1260ae13d_1791383210884_completion_certificate.pdf",
      verifyLabel: "View certificate",
    },
    {
      id: "asu-tesol",
      organization: "ARIZONA STATE UNIVERSITY",
      title: "TESOL - Teaching English to Speakers of Other Languages",
      detail: "Professional training · 90% complete",
      status: "in-progress",
      kind: "certificate",
      emphasis: "major",
      progress: 90,
    },
    {
      id: "meta-backend",
      organization: "META",
      title: "Meta Back-End Developer Professional Certificate",
      detail: "Professional certificate · 50% complete",
      status: "in-progress",
      kind: "certificate",
      emphasis: "major",
      progress: 50,
    },
  ] satisfies Credential[],
  philosophy: [
    {
      number: "01",
      title: "Curiosity",
      description:
        "Children learn best when they're invited to explore, not simply told to memorise.",
    },
    {
      number: "02",
      title: "Resilience",
      description:
        "A mistake isn't a failure, it's valuable information, so I encourage students to iterate until they succeed.",
    },
    {
      number: "03",
      title: "Clarity",
      description:
        "I break intricate concepts into small, accessible steps, so every learner builds confidence progressively.",
    },
  ],
  projects: [
    {
      name: "Patient Sync",
      category: "REAL-TIME WEB APPLICATION",
      description:
        "A real-time WebSocket platform featuring live dashboards and unit tests, built to explore responsive data flow and application state.",
      stack: ["Next.js", "WebSockets", "TypeScript", "Vitest"],
      href: "https://patient-sync-tan.vercel.app",
      linkLabel: "View live demo",
    },
    {
      name: "LinkDefender",
      category: "BROWSER SECURITY EXTENSION",
      description:
        "A browser extension that uses the VirusTotal API to help assess suspicious URLs and give users more context before visiting potentially unsafe links.",
      stack: ["TypeScript", "Browser Extension APIs", "VirusTotal API"],
      href: "https://github.com/abhi-ghosh/LinkDefender",
      linkLabel: "View source code",
    },
    {
      name: "Little Lemon",
      category: "META FRONT-END CAPSTONE",
      description:
        "A multi-page React application with cart, reservations and routing, developed as the capstone project for the Meta Front-End programme.",
      stack: ["React", "JavaScript", "Routing", "UI"],
      href: "https://little-lemon-capstone-kappa.vercel.app",
      linkLabel: "View live demo",
    },
    {
      name: "Pokédex",
      category: "API-POWERED WEB APP",
      description:
        "A responsive encyclopedia powered by a public REST API, with search, filtering and animation.",
      stack: ["React", "REST API", "Search", "Animation"],
      href: "https://pokedex-khaki-alpha.vercel.app",
      linkLabel: "View live demo",
    },
    {
      name: "Developer Portfolio",
      category: "PERSONAL DESIGN SYSTEM",
      description:
        "A Windows 98-inspired design system and developer portfolio built with Next.js and TypeScript.",
      stack: ["Next.js", "TypeScript", "Design Systems"],
      href: "https://abhiwillcode.vercel.app/",
      linkLabel: "View live portfolio",
    },
    {
      name: "This website",
      category: "DESIGN & DEVELOPMENT",
      description:
        "The portfolio you're viewing was designed and developed by me with Next.js, TypeScript, Tailwind CSS, Motion and Reicon.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "Reicon"],
      href: "https://github.com/abhi-ghosh/teaching-portfolio",
      linkLabel: "View source code",
    },
  ] as Project[],
  experience: [
    {
      role: "Private Tutor",
      organization: "Self-employed (Informal tutoring)",
      period: "April 2015 - March 2018",
      description:
        "Provided informal private tutoring during my undergraduate studies, helping students understand challenging concepts.",
      type: "education",
    },
    {
      role: "Founder & Video Producer",
      organization: "YouTube channel",
      period: "August 2023 - Present",
      description:
        "Built and monetized a channel from zero to 10,000+ subscribers and 11M+ views, managing filming, editing, audio and post-production.",
      type: "creator",
    },
    {
      role: "Client Relations & Operations Associate",
      organization: "Family-owned construction business",
      period: "May 2018 - Present",
      description:
        "Help families navigate significant property decisions, explain complex information clearly and maintain accurate documentation.",
      type: "professional",
    },
  ],
  languages: [
    { language: "English", proficiency: "Professional fluency · DET 145 · CEFR C1" },
    { language: "Bengali", proficiency: "Native" },
    { language: "Hindi", proficiency: "Fluent" },
  ],
  contact: {
    eyebrow: "LET'S BUILD SOMETHING MEANINGFUL",
    headline: "Good ideas start",
    accent: "with a conversation.",
    body: "Interested in my teaching approach, STEAM capabilities or a potential opportunity? I'd be glad to hear from you.",
    emailLabel: "EMAIL ME",
    linkedinLabel: "CONNECT ON LINKEDIN",
    sendEmailLabel: "Send an email",
    professionalProfilesLabel: "OTHER PROFESSIONAL PROFILES",
    professionalProfiles: [
      {
        label: "JobsKru",
        href: "https://jobskru.com/profile/abhiwillteach",
      },
      {
        label: "JobsDB",
        href: "https://th.jobsdb.com/profiles/abhijit-ghosh-p67jmjrk3c",
      },
    ],
  },
  footer: {
    tagline: "Making complex ideas click.",
    creditLead: "Made with",
    creditBridge: "by",
    creditName: "Abhijit Ghosh",
    backToTop: "BACK TO TOP",
  },
} as const;
