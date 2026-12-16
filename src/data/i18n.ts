export const locales = ["en", "fr", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  es: "Español",
};

const en = {
  meta: {
    title: "Mahera Keshan | Full-Stack Developer",
    description:
      "Portfolio of Mahera Keshan, a Software Engineering graduate and Full-Stack Developer specializing in React, Next.js, Node.js, ASP.NET and AI-powered features.",
  },
  nav: {
    menu: "Menu",
    closeMenu: "Close menu",
    main: "Main",
    home: "Home",
    work: "Work",
    services: "Services",
    about: "About",
    skills: "Skills",
    contact: "Contact Me",
    more: "More",
    cv: "CV / Resume",
    emailMe: "Email me",
    emailAria: "Email Mahera Keshan",
    social: "Social",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Email",
    phone: "Phone",
    preferences: "Preferences",
    toggleTheme: "Toggle color theme",
    chooseLanguage: "Choose language",
<<<<<<< HEAD
=======
    skip: "Skip to content",
    primaryNav: "Primary navigation",
    footerNav: "Footer navigation",
    sitePreferences: "Site preferences",
>>>>>>> 965d327 (Personalize portfolio: CV content, EN/FR/ES i18n, animations, vibrant palette, Tailwind, hero photo✏️)
    light: "Light",
    dark: "Dark",
  },
  hero: {
    availability: "Available for work",
    location: "Full-Stack Developer · Colombo, Sri Lanka",
    line1: "I build full-stack",
<<<<<<< HEAD
    line2: "apps with AI inside.",
    intro:
      "Software Engineering graduate crafting MERN, Next.js and ASP.NET applications with RESTful APIs, real-time features and AI-powered tools — open to full-stack or AI-focused internships.",
=======
    line2: "apps people remember.",
    intro:
      "Turning ideas into useful products with clean code, great design, and a focus on real impact.",
>>>>>>> 965d327 (Personalize portfolio: CV content, EN/FR/ES i18n, animations, vibrant palette, Tailwind, hero photo✏️)
    getInTouch: "Get in touch",
    viewProjects: "View Projects",
    viewCv: "View CV",
    coreStack: "Core stack",
  },
  projects: {
    eyebrow: "Selected work",
    title: "A selection of my software work that I am proud of",
    description:
      "From a MERN e-commerce platform to an AI banking assistant — each built with equal attention to utility, scale, and feel.",
    allRepos: "All Repos on GitHub",
    items: {
      "the-fashion-store": {
        title: "The Fashion Store — MERN E-commerce Platform",
        category: "MERN E-commerce",
        description:
          "A full-stack e-commerce platform with product catalog, cart, wishlist and order management, PayHere sandbox payments with secure webhook verification, and Redis-backed rate limiting on Dockerized infrastructure.",
      },
      "smart-banking-assistant": {
        title: "Smart Banking Assistant — AI Chatbot",
        category: "AI Chatbot · NLP",
        description:
          "A conversational banking application covering 5 banking domains, powered by 9 NLP algorithms — an intent detection engine across 18 categories with synonym expansion, confidence scoring, and a self-learning Teach Mode backed by SQLite.",
      },
      "re-source": {
        title: "Re-Source — AI-Powered B2B SaaS Marketplace",
        category: "B2B SaaS · AI",
        description:
          "Final year project: a multi-tenant B2B marketplace where one organization's waste stream becomes another's input. LangChain and the Hugging Face API power semantic matchmaking and chatbot-assisted negotiation, with real-time messaging over Socket.io.",
      },
      unimanage: {
        title: "UniManage — Course Management System",
        category: "Web Application · Team",
        description:
          "The Lecturer Module of a university course management system built with ASP.NET MVC, C#, MySQL and Entity Framework as part of a 4-member team — role-based access control and 11 lecturer features from course allocation to grading and messaging.",
      },
      floodready: {
        title: "FloodReady — Community Disaster Reporting",
        category: "Community Platform",
        description:
          "Moderated community flood and road-condition reporting for Sri Lanka — MERN + TypeScript + Leaflet with report freshness expiry, audit-logged moderation, and multilingual support in English, Sinhala and Tamil.",
      },
      "sampath-sales-analysis": {
        title: "Sampath Food City Sales Analysis",
        category: "Data Analytics · Python",
        description:
          "A secure command-line sales analysis system for a supermarket network — streaming CSV processing for million-row files with Factory, Singleton and Command patterns, PBKDF2-secured login, and a 64-test pytest suite with CI.",
      },
    } as Record<string, { title: string; category: string; description: string }>,
  },
  about: {
    eyebrow: "About",
    role: "Software Engineering Graduate · Full-Stack Developer",
    lead:
      "BSc (Hons) Software Engineering graduate (London Metropolitan University) who builds and tests MERN, Next.js and ASP.NET MVC applications — featuring RESTful APIs, role-based access control, real-time messaging and AI-powered features using LangChain and the Hugging Face API.",
    attrs: [
      "Fast Learner",
      "Problem Solving",
      "Team Collaboration",
      "Stakeholder Communication",
      "Fluent in English & Sinhala",
    ],
  },
  stats: {
    projects: { label: "Projects Built", caption: "From e-commerce to AI chatbots" },
<<<<<<< HEAD
=======
    aria: "Highlights",
>>>>>>> 965d327 (Personalize portfolio: CV content, EN/FR/ES i18n, animations, vibrant palette, Tailwind, hero photo✏️)
    technologies: {
      label: "Technologies",
      caption: "JS/TS, Python, C#, React, Node & more",
    },
    algorithms: { label: "NLP Algorithms", caption: "Powering my AI chatbots" },
    years: { label: "Years Coding", caption: "Coding since 2023" },
  },
  services: {
    eyebrow: "What I Do",
    title: "Engineering across the full stack — with AI where it counts",
    items: [
      {
        title: "Full-Stack Web Development",
        description:
          "Building responsive, scalable web applications with React, Next.js, Node.js and clean RESTful APIs — from database to polished UI.",
      },
      {
        title: "AI & NLP Integration",
        description:
          "Adding AI-powered features to products: intent detection, confidence scoring, LangChain workflows and Hugging Face API integrations.",
      },
      {
        title: "Backend & API Development",
        description:
          "Engineering secure server-side systems with Express.js and ASP.NET MVC — role-based access control, rate limiting and reliable data flows.",
      },
      {
        title: "Databases & Automated Testing",
        description:
          "Modelling data in SQL and NoSQL stores (MongoDB, MySQL, SQLite, Redis) and keeping it trustworthy with automated test suites and CI.",
      },
    ],
  },
  skills: {
    eyebrow: "Tech Arsenal",
    title: "Skills",
    description:
      "Select any folder to fan out the frameworks, languages, and tools behind my builds.",
    itemsWord: "items",
    open: "Open",
    close: "Close",
    folders: {
      frontend: {
        title: "Frontend",
        desc: "Interfaces in React & Next.js, styled with modern CSS.",
      },
      backend: {
        title: "Backend",
        desc: "RESTful APIs, server-side frameworks and data stores.",
      },
      tools: {
        title: "AI & Tools",
        desc: "AI/NLP tooling plus the everyday workflow toolkit.",
      },
    },
  },
  aitoolkit: {
    eyebrow: "AI & NLP Toolkit",
    title: "How I build AI-powered features",
    description:
      "The techniques behind my chatbots and AI marketplaces — from intent detection to self-learning.",
    items: [
      {
        title: "Intent Detection Engine",
        desc: "18 banking intent categories with synonym expansion and confidence scoring — powering context-aware conversations across 5 banking domains.",
      },
      {
        title: "9-Algorithm NLP Pipeline",
        desc: "Tokenization, stemming, normalization, intent detection and self-learning — each algorithm evaluated with time and space complexity analysis.",
      },
      {
        title: "Self-Learning Teach Mode",
        desc: "Taught answers persist in a SQLite-backed knowledge base, so the assistant keeps learning from users long after deployment.",
      },
      {
        title: "LangChain & Hugging Face",
        desc: "AI-driven product features in production-shaped apps — semantic matchmaking and chatbot-assisted negotiation in the Re-Source marketplace.",
      },
    ],
  },
  github: {
    eyebrow: "Open Source & Code",
    title: "GitHub Activity",
    contributionsThisYear: "Contributions this year",
    contributionsIn: "Contributions in {year}",
    contributions: "contributions",
    less: "Less",
    more: "More",
    thisYear: "This year",
    failed: "Couldn't load contribution data right now.",
    openProfileAria: "Open @{user} on GitHub",
    gridAria: "Contributions this year",
  },
  achievements: {
    eyebrow: "Coursework & Achievements",
    title: "Standout work from my degree",
    open: "open",
    items: [
      {
        title: "Final Year Project — Re-Source",
        desc: "A multi-tenant AI-powered B2B SaaS marketplace built on the MERN stack, validated through stakeholder surveys with Sri Lankan manufacturing businesses and backed by 6 test suites.",
      },
      {
        title: "64-Test Suite with CI",
        desc: "The Sampath Food City sales analysis system streams million-row CSV files through Factory, Singleton and Command patterns — proven by a 64-test pytest suite wired into continuous integration.",
      },
      {
        title: "NLP Algorithm Analysis",
        desc: "Compared time and space complexity across 8 NLP algorithms before engineering the 18-category intent detection engine behind the Smart Banking Assistant.",
      },
      {
        title: "Security by Default",
        desc: "Role-based access control, password encryption, SQL-injection and XSS input validation, and payment webhook verification across UniManage and The Fashion Store.",
      },
      {
        title: "Multilingual Platform Delivery",
        desc: "FloodReady serves English, Sinhala and Tamil with moderated, audit-logged community reporting — built with MERN, TypeScript and Leaflet.",
      },
      {
        title: "Second Class Upper Division",
        desc: "BSc (Hons) Software Engineering (Top-Up) at London Metropolitan University — graduated Sep 2026, after a Pearson BTEC Level 5 HND in Computing.",
      },
    ],
  },
  education: {
    eyebrow: "Education",
    title: "Academic background",
    items: [
      {
        period: "Sep 2023 – Sep 2026 · Graduated",
        title: "BSc (Hons) Software Engineering (Top-Up)",
        subtitle: "Second Class Upper Division",
        institution: "London Metropolitan University (UK) · via ESOFT Metro Campus",
      },
      {
        period: "Sep 2023 – Sep 2025",
        title: "Pearson BTEC Level 5 HND in Computing",
        subtitle: "Software Engineering",
        institution: "ESOFT Metro Campus",
      },
    ],
  },
  strengths: {
    eyebrow: "How I Work",
    title: "What I bring to every team",
    ariaLabel: "Strengths",
    provenIn: "Proven in",
    viewProject: "View project",
    items: [
      {
        name: "Fast Learner",
        quote:
          "Picked up LangChain and the Hugging Face API and shipped two AI-driven features — semantic matchmaking and chatbot-assisted negotiation — inside my final year project timeline.",
        project: "Re-Source — AI B2B Marketplace",
      },
      {
        name: "Problem Solving",
        quote:
          "Engineered an intent detection engine covering 18 banking intent categories with synonym expansion and confidence scoring, and analyzed time and space complexity across 8 NLP algorithms to tune the pipeline.",
        project: "Smart Banking Assistant — AI Chatbot",
      },
      {
        name: "Team Collaboration",
        quote:
          "Built the Lecturer Module of UniManage alongside 3 teammates in an agile workflow, delivering 11 lecturer-facing features from course allocation to grading and messaging.",
        project: "UniManage — Course Management System",
      },
      {
        name: "Stakeholder Communication",
        quote:
          "Ran requirements surveys with Sri Lankan manufacturing businesses and translated their real industrial workflows into product features for the marketplace.",
        project: "Re-Source — Final Year Project",
      },
      {
        name: "Highly Flexible",
        quote:
          "Comfortable across the whole stack — React frontends, Node.js and Express APIs, MongoDB modelling, PayHere payment webhooks and Dockerized Redis infrastructure.",
        project: "The Fashion Store — E-commerce",
      },
    ],
  },
  footer: {
    navigation: "Navigation",
    projects: "Projects",
    skills: "Skills",
    githubActivity: "GitHub Activity",
    cv: "CV / Resume",
    connect: "Connect",
    workspace: "Workspace",
    location: "Colombo, Sri Lanka · UTC+5:30",
    openToWork: "git: open to work",
    getInTouch: "Get in touch",
    cliLabel: "Run a command or copy my email.",
    cliPlaceholder: "mahera.keshan0@gmail.com or 'help'",
    copy: "COPY",
    rights: "© 2026 Mahera Keshan. All rights reserved.",
    cvLink: "CV",
  },
  cv: {
    label: "Curriculum Vitae",
    role: "Software Engineering Graduate | Full-Stack Developer",
    summary: "Professional Summary",
    summaryText:
      "Software Engineering graduate (BSc (Hons), London Metropolitan University) seeking a full-stack or AI-focused software engineering internship. Built and tested MERN, Next.js and ASP.NET MVC applications featuring RESTful APIs, role-based access control, real-time messaging and AI-powered features using LangChain and the Hugging Face API.",
    education: "Education",
    educationItems: [
      "BSc (Hons) Software Engineering (Top-Up) — Second Class Upper Division | Graduated Sep 2026",
      "Pearson BTEC Level 5 HND in Computing (Software Engineering) | Sep 2023 - Sep 2025",
    ],
    educationInstitutions: [
      "London Metropolitan University (UK) — via ESOFT Metro Campus",
      "ESOFT Metro Campus",
    ],
    technicalSkills: "Technical Skills",
    skillGroups: [
      {
        label: "Programming & Fundamentals",
        items: "JavaScript, TypeScript, Python, C#, OOP, Data Structures & Algorithms",
      },
      { label: "Frontend Development", items: "React, Next.js, HTML, CSS, Tailwind CSS" },
      { label: "Backend Development", items: "Node.js, Express.js, ASP.NET MVC, RESTful APIs" },
      {
        label: "AI / NLP",
        items: "LangChain, Hugging Face API, NLP, Intent Detection, Confidence Scoring",
      },
      {
        label: "Databases & ORM",
        items: "SQL, MongoDB, MySQL, SQLite, Entity Framework, Redis, Mongoose",
      },
      {
        label: "Tools & Practices",
        items: "Git, Postman, Socket.io, Figma, Agile Methodology, Docker, Vitest, Unit Testing",
      },
    ],
    projects: "Projects",
    githubWord: "GitHub",
    projectItems: [
      {
        title: "The Fashion Store — MERN E-commerce Platform",
        meta: "Personal Project | 2026 - Present",
        bullets: [
          "Developing a full-stack e-commerce platform with RESTful APIs using React, Node.js, Express.js and MongoDB.",
          "Implementing product catalog, shopping cart, wishlist and order management functionality.",
          "Integrating PayHere sandbox payments with secure webhook verification.",
          "Implementing Redis-backed rate limiting using Dockerized Redis infrastructure.",
          "Strengthening API security, automated testing, database performance and application reliability.",
        ],
      },
      {
        title: "Smart Banking Assistant — AI Chatbot",
        meta: "Apr 2026 - May 2026",
        bullets: [
          "Created a full-stack conversational banking application covering 5 banking domains using Next.js 15, React, TypeScript, Tailwind CSS, and SQLite.",
          "Applied 9 NLP/AI algorithms, including tokenization, stemming, intent detection, and self-learning, to power the language-processing pipeline.",
          "Engineered an intent detection engine covering 18 banking-related intent categories with synonym expansion and confidence scoring.",
          "Added a Teach Mode that persists user-taught answers in a SQLite-backed knowledge base and supports continuous self-learning.",
          "Designed context-aware follow-up handling across banking conversations and analyzed time and space complexity across 8 NLP algorithms.",
        ],
      },
      {
        title: "Re-Source — AI-Powered B2B SaaS Marketplace",
        meta: "Final Year Project | Nov 2025 - Apr 2026",
        bullets: [
          "Built a multi-tenant B2B marketplace (MongoDB, Express.js, React, Node.js) with RESTful APIs and secure multi-organization access.",
          "Integrated LangChain and the Hugging Face API to power 2 AI-driven features: semantic matchmaking and chatbot-assisted negotiation.",
          "Enabled real-time user negotiation and messaging using Socket.io.",
          "Validated authentication, AI search, order processing, real-time messaging and admin workflows with 6 test suites.",
          "Tracked 2 sustainability metrics: CO2 reduction and waste diversion.",
          "Conducted stakeholder surveys with Sri Lankan manufacturing businesses during requirements analysis to align features with industrial needs.",
        ],
      },
      {
        title: "UniManage — Lecturer Module, Course Management System",
        meta: "Team Project | Jan 2026 - Mar 2026",
        bullets: [
          "Built the Lecturer Module using ASP.NET MVC, C#, MySQL, and Entity Framework as part of a 4-member team.",
          "Secured lecturer authentication with role-based access control and password encryption, restricting access to lecturer-specific functionality.",
          "Delivered 11 lecturer-facing features, including course allocation, material uploads, assignment creation, submission tracking, grading, feedback, and messaging.",
          "Designed 3 system diagrams (ER, class, and use case) and applied input validation to address SQL injection and XSS risks.",
        ],
      },
    ],
    personalAttributes: "Personal Attributes",
    softSkills: "Soft Skills: ",
    softSkillsText:
      "Fast Learner, Highly Flexible, Problem Solving, Team Collaboration, Stakeholder Communication",
    languages: "Languages: ",
    languagesText: "Fluent in English and Sinhala",
    backToPortfolio: "Back to portfolio",
    cvTitle: "CV / Resume — Mahera Keshan",
    cvDescription:
      "Curriculum vitae of Mahera Keshan — Software Engineering graduate and Full-Stack Developer (React, Next.js, Node.js, ASP.NET, AI/NLP).",
  },
};

export type Dict = typeof en;

const fr: Dict = {
  meta: {
    title: "Mahera Keshan | Développeur Full-Stack",
    description:
      "Portfolio de Mahera Keshan, diplômé en génie logiciel et développeur Full-Stack spécialisé en React, Next.js, Node.js, ASP.NET et fonctionnalités basées sur l'IA.",
  },
  nav: {
    menu: "Menu",
    closeMenu: "Fermer le menu",
    main: "Principal",
    home: "Accueil",
    work: "Projets",
    services: "Services",
    about: "À propos",
    skills: "Compétences",
    contact: "Me contacter",
    more: "Plus",
    cv: "CV / Résumé",
    emailMe: "M'écrire",
    emailAria: "Écrire à Mahera Keshan",
    social: "Réseaux",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "E-mail",
    phone: "Téléphone",
    preferences: "Préférences",
    toggleTheme: "Changer le thème",
    chooseLanguage: "Choisir la langue",
<<<<<<< HEAD
=======
    skip: "Aller au contenu",
    primaryNav: "Navigation principale",
    footerNav: "Navigation de pied de page",
    sitePreferences: "Préférences du site",
>>>>>>> 965d327 (Personalize portfolio: CV content, EN/FR/ES i18n, animations, vibrant palette, Tailwind, hero photo✏️)
    light: "Clair",
    dark: "Sombre",
  },
  hero: {
    availability: "Disponible pour un poste",
    location: "Développeur Full-Stack · Colombo, Sri Lanka",
    line1: "Je construis des apps",
<<<<<<< HEAD
    line2: "full-stack avec IA.",
    intro:
      "Diplômé en génie logiciel, je conçois des applications MERN, Next.js et ASP.NET avec des API RESTful, des fonctionnalités temps réel et des outils basés sur l'IA — ouvert à un stage full-stack ou orienté IA.",
=======
    line2: "qui marquent les esprits.",
    intro:
      "Transformer les idées en produits utiles, avec un code propre, un design soigné et un réel souci d'impact.",
>>>>>>> 965d327 (Personalize portfolio: CV content, EN/FR/ES i18n, animations, vibrant palette, Tailwind, hero photo✏️)
    getInTouch: "Me contacter",
    viewProjects: "Voir les projets",
    viewCv: "Voir le CV",
    coreStack: "Stack principale",
  },
  projects: {
    eyebrow: "Projets sélectionnés",
    title: "Une sélection de mes réalisations dont je suis fier",
    description:
      "D'une plateforme e-commerce MERN à un assistant bancaire IA — chacun conçu avec autant d'attention à l'utilité, l'échelle et le rendu.",
    allRepos: "Tous les dépôts sur GitHub",
    items: {
      "the-fashion-store": {
        title: "The Fashion Store — Plateforme e-commerce MERN",
        category: "E-commerce MERN",
        description:
          "Une plateforme e-commerce full-stack avec catalogue produits, panier, liste d'envies et gestion des commandes, paiements sandbox PayHere avec vérification sécurisée des webhooks, et limitation de débit Redis sur infrastructure Docker.",
      },
      "smart-banking-assistant": {
        title: "Smart Banking Assistant — Chatbot IA",
        category: "Chatbot IA · NLP",
        description:
          "Une application bancaire conversationnelle couvrant 5 domaines, propulsée par 9 algorithmes de NLP — un moteur de détection d'intentions sur 18 catégories avec expansion de synonymes, score de confiance et mode d'apprentissage autonome basé sur SQLite.",
      },
      "re-source": {
        title: "Re-Source — Marketplace B2B SaaS propulsée par l'IA",
        category: "SaaS B2B · IA",
        description:
          "Projet de fin d'études : une marketplace B2B multi-locataires où les déchets d'une organisation deviennent la ressource d'une autre. LangChain et l'API Hugging Face alimentent le matching sémantique et la négociation assistée par chatbot, avec messagerie temps réel via Socket.io.",
      },
      unimanage: {
        title: "UniManage — Système de gestion de cours",
        category: "Application web · Équipe",
        description:
          "Le module Enseignant d'un système de gestion de cours universitaire construit avec ASP.NET MVC, C#, MySQL et Entity Framework au sein d'une équipe de 4 — contrôle d'accès par rôles et 11 fonctionnalités enseignants, de l'allocation des cours à la notation et la messagerie.",
      },
      floodready: {
        title: "FloodReady — Signalement communautaire de catastrophes",
        category: "Plateforme communautaire",
        description:
          "Signalement communautaire modéré des inondations et de l'état des routes au Sri Lanka — MERN + TypeScript + Leaflet avec expiration de fraîcheur des rapports, modération tracée et support multilingue (anglais, singhalais, tamoul).",
      },
      "sampath-sales-analysis": {
        title: "Analyse des ventes — Sampath Food City",
        category: "Analyse de données · Python",
        description:
          "Un système d'analyse des ventes en ligne de commande sécurisé pour un réseau de supermarchés — traitement CSV en flux pour des fichiers de millions de lignes avec les motifs Factory, Singleton et Command, connexion PBKDF2 et suite de 64 tests pytest avec CI.",
      },
    },
  },
  about: {
    eyebrow: "À propos",
    role: "Diplômé en génie logiciel · Développeur Full-Stack",
    lead:
      "Diplômé d'un BSc (Hons) en génie logiciel (London Metropolitan University), je construis et teste des applications MERN, Next.js et ASP.NET MVC — avec des API RESTful, un contrôle d'accès par rôles, de la messagerie temps réel et des fonctionnalités IA via LangChain et l'API Hugging Face.",
    attrs: [
      "Apprentissage rapide",
      "Résolution de problèmes",
      "Travail d'équipe",
      "Communication avec les parties prenantes",
      "Anglais & singhalais courants",
    ],
  },
  stats: {
    projects: { label: "Projets réalisés", caption: "De l'e-commerce aux chatbots IA" },
<<<<<<< HEAD
=======
    aria: "Points forts",
>>>>>>> 965d327 (Personalize portfolio: CV content, EN/FR/ES i18n, animations, vibrant palette, Tailwind, hero photo✏️)
    technologies: {
      label: "Technologies",
      caption: "JS/TS, Python, C#, React, Node et plus",
    },
    algorithms: { label: "Algorithmes NLP", caption: "Au cœur de mes chatbots IA" },
    years: { label: "Années de code", caption: "Depuis 2023",
    },
  },
  services: {
    eyebrow: "Ce que je fais",
    title: "De l'ingénierie full-stack — avec l'IA là où elle compte",
    items: [
      {
        title: "Développement web full-stack",
        description:
          "Des applications web réactives et évolutives avec React, Next.js, Node.js et des API RESTful soignées — de la base de données à l'interface.",
      },
      {
        title: "Intégration IA & NLP",
        description:
          "Des fonctionnalités IA pour vos produits : détection d'intentions, score de confiance, workflows LangChain et intégrations de l'API Hugging Face.",
      },
      {
        title: "Développement backend & API",
        description:
          "Des systèmes serveur sécurisés avec Express.js et ASP.NET MVC — contrôle d'accès par rôles, limitation de débit et flux de données fiables.",
      },
      {
        title: "Bases de données & tests automatisés",
        description:
          "Modélisation des données en SQL et NoSQL (MongoDB, MySQL, SQLite, Redis) et fiabilité garantie par des suites de tests automatisés et la CI.",
      },
    ],
  },
  skills: {
    eyebrow: "Arsenal technique",
    title: "Compétences",
    description:
      "Sélectionnez un dossier pour déployer les frameworks, langages et outils derrière mes réalisations.",
    itemsWord: "éléments",
    open: "Ouvrir",
    close: "Fermer",
    folders: {
      frontend: {
        title: "Frontend",
        desc: "Des interfaces en React & Next.js, stylées avec un CSS moderne.",
      },
      backend: {
        title: "Backend",
        desc: "API RESTful, frameworks serveur et bases de données.",
      },
      tools: {
        title: "IA & Outils",
        desc: "L'outillage IA/NLP plus la boîte à outils du quotidien.",
      },
    },
  },
  aitoolkit: {
    eyebrow: "Boîte à outils IA & NLP",
    title: "Comment je construis des fonctionnalités IA",
    description:
      "Les techniques derrière mes chatbots et marketplaces IA — de la détection d'intentions à l'apprentissage autonome.",
    items: [
      {
        title: "Moteur de détection d'intentions",
        desc: "18 catégories d'intentions bancaires avec expansion de synonymes et score de confiance — pour des conversations contextuelles sur 5 domaines bancaires.",
      },
      {
        title: "Pipeline NLP à 9 algorithmes",
        desc: "Tokenisation, stemming, normalisation, détection d'intentions et auto-apprentissage — chaque algorithmique évalué en complexité temps et espace.",
      },
      {
        title: "Mode enseignant auto-apprenant",
        desc: "Les réponses enseignées persistent dans une base de connaissances SQLite : l'assistant continue d'apprendre des utilisateurs bien après le déploiement.",
      },
      {
        title: "LangChain & Hugging Face",
        desc: "Des fonctionnalités IA dans des applications grandeur nature — matching sémantique et négociation assistée par chatbot sur la marketplace Re-Source.",
      },
    ],
  },
  github: {
    eyebrow: "Open source & code",
    title: "Activité GitHub",
    contributionsThisYear: "Contributions cette année",
    contributionsIn: "Contributions en {year}",
    contributions: "contributions",
    less: "Moins",
    more: "Plus",
    thisYear: "Cette année",
    failed: "Impossible de charger les données de contribution.",
    openProfileAria: "Ouvrir @{user} sur GitHub",
    gridAria: "Contributions cette année",
  },
  achievements: {
    eyebrow: "Travaux & réalisations",
    title: "Les temps forts de mon parcours",
    open: "ouvrir",
    items: [
      {
        title: "Projet de fin d'études — Re-Source",
        desc: "Une marketplace B2B SaaS multi-locataires propulsée par l'IA sur la stack MERN, validée par des enquêtes auprès d'industriels sri-lankais et couverte par 6 suites de tests.",
      },
      {
        title: "Suite de 64 tests avec CI",
        desc: "Le système d'analyse des ventes Sampath Food City traite en flux des CSV de millions de lignes avec les motifs Factory, Singleton et Command — prouvé par 64 tests pytest intégrés à l'intégration continue.",
      },
      {
        title: "Analyse d'algorithmes NLP",
        desc: "Comparaison des complexités temps et espace de 8 algorithmes NLP avant de concevoir le moteur de détection d'intentions à 18 catégories du Smart Banking Assistant.",
      },
      {
        title: "La sécurité par défaut",
        desc: "Contrôle d'accès par rôles, chiffrement des mots de passe, validation contre l'injection SQL et les XSS, et vérification des webhooks de paiement sur UniManage et The Fashion Store.",
      },
      {
        title: "Livraison d'une plateforme multilingue",
        desc: "FloodReady sert l'anglais, le singhalais et le tamoul avec un signalement communauté modéré et tracé — construit avec MERN, TypeScript et Leaflet.",
      },
      {
        title: "Second Class Upper Division",
        desc: "BSc (Hons) Software Engineering (Top-Up) à London Metropolitan University — diplômé en sept. 2026, après un Pearson BTEC Level 5 HND en Computing.",
      },
    ],
  },
  education: {
    eyebrow: "Formation",
    title: "Parcours académique",
    items: [
      {
        period: "Sept. 2023 – Sept. 2026 · Diplômé",
        title: "BSc (Hons) Software Engineering (Top-Up)",
        subtitle: "Second Class Upper Division",
        institution: "London Metropolitan University (Royaume-Uni) · via ESOFT Metro Campus",
      },
      {
        period: "Sept. 2023 – Sept. 2025",
        title: "Pearson BTEC Level 5 HND en Computing",
        subtitle: "Génie logiciel",
        institution: "ESOFT Metro Campus",
      },
    ],
  },
  strengths: {
    eyebrow: "Ma façon de travailler",
    title: "Ce que j'apporte à chaque équipe",
    ariaLabel: "Points forts",
    provenIn: "Démontré sur",
    viewProject: "Voir le projet",
    items: [
      {
        name: "Apprentissage rapide",
        quote:
          "J'ai appris LangChain et l'API Hugging Face et livré deux fonctionnalités IA — matching sémantique et négociation assistée par chatbot — dans les délais de mon projet de fin d'études.",
        project: "Re-Source — Marketplace B2B IA",
      },
      {
        name: "Résolution de problèmes",
        quote:
          "J'ai conçu un moteur de détection d'intentions couvrant 18 catégories bancaires avec expansion de synonymes et score de confiance, et analysé la complexité temps et espace de 8 algorithmes NLP pour optimiser le pipeline.",
        project: "Smart Banking Assistant — Chatbot IA",
      },
      {
        name: "Travail d'équipe",
        quote:
          "J'ai construit le module Enseignant d'UniManage avec 3 coéquipiers en méthodologie agile, livrant 11 fonctionnalités enseignants, de l'allocation des cours à la notation et la messagerie.",
        project: "UniManage — Système de gestion de cours",
      },
      {
        name: "Communication avec les parties prenantes",
        quote:
          "J'ai mené des enquêtes auprès d'industriels sri-lankais et traduit leurs processus industriels réels en fonctionnalités produit pour la marketplace.",
        project: "Re-Source — Projet de fin d'études",
      },
      {
        name: "Grande flexibilité",
        quote:
          "À l'aise sur toute la stack — frontends React, API Node.js et Express, modélisation MongoDB, webhooks de paiement PayHere et infrastructure Redis sous Docker.",
        project: "The Fashion Store — E-commerce",
      },
    ],
  },
  footer: {
    navigation: "Navigation",
    projects: "Projets",
    skills: "Compétences",
    githubActivity: "Activité GitHub",
    cv: "CV / Résumé",
    connect: "Contact",
    workspace: "Espace de travail",
    location: "Colombo, Sri Lanka · UTC+5:30",
    openToWork: "git: ouvert aux opportunités",
    getInTouch: "Me contacter",
    cliLabel: "Exécutez une commande ou copiez mon e-mail.",
    cliPlaceholder: "mahera.keshan0@gmail.com ou 'help'",
    copy: "COPIER",
    rights: "© 2026 Mahera Keshan. Tous droits réservés.",
    cvLink: "CV",
  },
  cv: {
    label: "Curriculum Vitae",
    role: "Diplômé en génie logiciel | Développeur Full-Stack",
    summary: "Profil professionnel",
    summaryText:
      "Diplômé en génie logiciel (BSc (Hons), London Metropolitan University) à la recherche d'un stage en génie logiciel full-stack ou orienté IA. J'ai construit et testé des applications MERN, Next.js et ASP.NET MVC avec des API RESTful, un contrôle d'accès par rôles, de la messagerie temps réel et des fonctionnalités IA via LangChain et l'API Hugging Face.",
    education: "Formation",
    educationItems: [
      "BSc (Hons) Software Engineering (Top-Up) — Second Class Upper Division | Diplômé sept. 2026",
      "Pearson BTEC Level 5 HND en Computing (génie logiciel) | sept. 2023 - sept. 2025",
    ],
    educationInstitutions: [
      "London Metropolitan University (Royaume-Uni) — via ESOFT Metro Campus",
      "ESOFT Metro Campus",
    ],
    technicalSkills: "Compétences techniques",
    skillGroups: [
      {
        label: "Programmation & fondamentaux",
        items: "JavaScript, TypeScript, Python, C#, POO, structures de données & algorithmes",
      },
      { label: "Développement frontend", items: "React, Next.js, HTML, CSS, Tailwind CSS" },
      { label: "Développement backend", items: "Node.js, Express.js, ASP.NET MVC, API RESTful" },
      {
        label: "IA / NLP",
        items: "LangChain, API Hugging Face, NLP, détection d'intentions, score de confiance",
      },
      {
        label: "Bases de données & ORM",
        items: "SQL, MongoDB, MySQL, SQLite, Entity Framework, Redis, Mongoose",
      },
      {
        label: "Outils & pratiques",
        items: "Git, Postman, Socket.io, Figma, méthodologie agile, Docker, Vitest, tests unitaires",
      },
    ],
    projects: "Projets",
    githubWord: "GitHub",
    projectItems: [
      {
        title: "The Fashion Store — Plateforme e-commerce MERN",
        meta: "Projet personnel | 2026 - aujourd'hui",
        bullets: [
          "Développement d'une plateforme e-commerce full-stack avec API RESTful (React, Node.js, Express.js et MongoDB).",
          "Mise en place du catalogue produits, du panier, de la liste d'envies et de la gestion des commandes.",
          "Intégration des paiements sandbox PayHere avec vérification sécurisée des webhooks.",
          "Mise en place de la limitation de débit Redis sur infrastructure Redis sous Docker.",
          "Renforcement de la sécurité des API, des tests automatisés, des performances de base de données et de la fiabilité.",
        ],
      },
      {
        title: "Smart Banking Assistant — Chatbot IA",
        meta: "Avr. 2026 - mai 2026",
        bullets: [
          "Création d'une application bancaire conversationnelle full-stack couvrant 5 domaines avec Next.js 15, React, TypeScript, Tailwind CSS et SQLite.",
          "Application de 9 algorithmes NLP/IA — tokenisation, stemming, détection d'intentions et auto-apprentissage — pour le pipeline de traitement du langage.",
          "Conception d'un moteur de détection d'intentions sur 18 catégories bancaires avec expansion de synonymes et score de confiance.",
          "Ajout d'un mode Enseignant qui persiste les réponses apprises dans une base de connaissances SQLite et permet l'apprentissage continu.",
          "Conception de la gestion contextuelle des relances dans les conversations bancaires et analyse de la complexité temps et espace de 8 algorithmes NLP.",
        ],
      },
      {
        title: "Re-Source — Marketplace B2B SaaS propulsée par l'IA",
        meta: "Projet de fin d'études | nov. 2025 - avr. 2026",
        bullets: [
          "Construction d'une marketplace B2B multi-locataires (MongoDB, Express.js, React, Node.js) avec API RESTful et accès multi-organisation sécurisé.",
          "Intégration de LangChain et de l'API Hugging Face pour 2 fonctionnalités IA : matching sémantique et négociation assistée par chatbot.",
          "Mise en place de la négociation et de la messagerie temps réel via Socket.io.",
          "Validation de l'authentification, de la recherche IA, du traitement des commandes, de la messagerie temps réel et des workflows admin par 6 suites de tests.",
          "Suivi de 2 indicateurs de durabilité : réduction du CO2 et valorisation des déchets.",
          "Enquêtes auprès d'industriels sri-lankais lors de l'analyse des besoins pour aligner les fonctionnalités sur les réalités du terrain.",
        ],
      },
      {
        title: "UniManage — Module Enseignant, système de gestion de cours",
        meta: "Projet d'équipe | janv. 2026 - mars 2026",
        bullets: [
          "Construction du module Enseignant avec ASP.NET MVC, C#, MySQL et Entity Framework au sein d'une équipe de 4 personnes.",
          "Sécurisation de l'authentification des enseignants par contrôle d'accès par rôles et chiffrement des mots de passe.",
          "Livraison de 11 fonctionnalités enseignants : allocation des cours, dépôt de supports, création de devoirs, suivi des rendus, notation, feedback et messagerie.",
          "Conception de 3 diagrammes système (ER, classes, cas d'utilisation) et validation des entrées contre l'injection SQL et les XSS.",
        ],
      },
    ],
    personalAttributes: "Qualités personnelles",
    softSkills: "Compétences transversales : ",
    softSkillsText:
      "Apprentissage rapide, grande flexibilité, résolution de problèmes, travail d'équipe, communication avec les parties prenantes",
    languages: "Langues : ",
    languagesText: "Anglais et singhalais courants",
    backToPortfolio: "Retour au portfolio",
    cvTitle: "CV / Résumé — Mahera Keshan",
    cvDescription:
      "Curriculum vitae de Mahera Keshan — diplômé en génie logiciel et développeur Full-Stack (React, Next.js, Node.js, ASP.NET, IA/NLP).",
  },
};

const es: Dict = {
  meta: {
    title: "Mahera Keshan | Desarrollador Full-Stack",
    description:
      "Portafolio de Mahera Keshan, graduado en Ingeniería de Software y desarrollador Full-Stack especializado en React, Next.js, Node.js, ASP.NET y funcionalidades con IA.",
  },
  nav: {
    menu: "Menú",
    closeMenu: "Cerrar menú",
    main: "Principal",
    home: "Inicio",
    work: "Proyectos",
    services: "Servicios",
    about: "Sobre mí",
    skills: "Habilidades",
    contact: "Contáctame",
    more: "Más",
    cv: "CV / Resumen",
    emailMe: "Escríbeme",
    emailAria: "Escribir a Mahera Keshan",
    social: "Redes",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Correo",
    phone: "Teléfono",
    preferences: "Preferencias",
    toggleTheme: "Cambiar tema",
    chooseLanguage: "Elegir idioma",
<<<<<<< HEAD
=======
    skip: "Saltar al contenido",
    primaryNav: "Navegación principal",
    footerNav: "Navegación del pie de página",
    sitePreferences: "Preferencias del sitio",
>>>>>>> 965d327 (Personalize portfolio: CV content, EN/FR/ES i18n, animations, vibrant palette, Tailwind, hero photo✏️)
    light: "Claro",
    dark: "Oscuro",
  },
  hero: {
    availability: "Disponible para trabajar",
    location: "Desarrollador Full-Stack · Colombo, Sri Lanka",
    line1: "Construyo apps full-stack",
<<<<<<< HEAD
    line2: "con IA integrada.",
    intro:
      "Graduado en Ingeniería de Software; construyo aplicaciones MERN, Next.js y ASP.NET con API RESTful, funciones en tiempo real y herramientas con IA — abierto a prácticas de full-stack o enfocadas en IA.",
=======
    line2: "que la gente recuerda.",
    intro:
      "Convertir ideas en productos útiles, con código limpio, gran diseño y un enfoque en el impacto real.",
>>>>>>> 965d327 (Personalize portfolio: CV content, EN/FR/ES i18n, animations, vibrant palette, Tailwind, hero photo✏️)
    getInTouch: "Contáctame",
    viewProjects: "Ver proyectos",
    viewCv: "Ver CV",
    coreStack: "Stack principal",
  },
  projects: {
    eyebrow: "Trabajo seleccionado",
    title: "Una selección de mi trabajo del que me siento orgulloso",
    description:
      "Desde una plataforma de comercio electrónico MERN hasta un asistente bancario con IA — cada proyecto con la misma atención a la utilidad, la escala y la experiencia.",
    allRepos: "Todos los repos en GitHub",
    items: {
      "the-fashion-store": {
        title: "The Fashion Store — Plataforma e-commerce MERN",
        category: "E-commerce MERN",
        description:
          "Una plataforma de comercio electrónico full-stack con catálogo de productos, carrito, lista de deseos y gestión de pedidos; pagos sandbox de PayHere con verificación segura de webhooks y limitación de tasa con Redis sobre infraestructura Docker.",
      },
      "smart-banking-assistant": {
        title: "Smart Banking Assistant — Chatbot con IA",
        category: "Chatbot IA · NLP",
        description:
          "Una aplicación bancaria conversacional que cubre 5 dominios, impulsada por 9 algoritmos de NLP — un motor de detección de intenciones en 18 categorías con expansión de sinónimos, puntuación de confianza y modo de autoaprendizaje respaldado por SQLite.",
      },
      "re-source": {
        title: "Re-Source — Marketplace B2B SaaS con IA",
        category: "SaaS B2B · IA",
        description:
          "Proyecto final de carrera: un marketplace B2B multiinquilino donde los residuos de una organización se convierten en recursos de otra. LangChain y la API de Hugging Face impulsan el emparejamiento semántico y la negociación asistida por chatbot, con mensajería en tiempo real vía Socket.io.",
      },
      unimanage: {
        title: "UniManage — Sistema de gestión de cursos",
        category: "Aplicación web · Equipo",
        description:
          "El módulo de Docentes de un sistema universitario de gestión de cursos, construido con ASP.NET MVC, C#, MySQL y Entity Framework en un equipo de 4 — control de acceso por roles y 11 funciones docentes, desde la asignación de cursos hasta la calificación y la mensajería.",
      },
      floodready: {
        title: "FloodReady — Reportes comunitarios de desastres",
        category: "Plataforma comunitaria",
        description:
          "Reportes comunitarios moderados de inundaciones y estado de carreteras en Sri Lanka — MERN + TypeScript + Leaflet con caducidad de frescura de reportes, moderación auditada y soporte multingüe (inglés, cingalés y tamil).",
      },
      "sampath-sales-analysis": {
        title: "Análisis de ventas — Sampath Food City",
        category: "Análisis de datos · Python",
        description:
          "Un sistema seguro de análisis de ventas por línea de comandos para una red de supermercados — procesamiento de CSV en streaming para archivos de millones de filas con los patrones Factory, Singleton y Command, inicio de sesión PBKDF2 y 64 tests pytest con CI.",
      },
    },
  },
  about: {
    eyebrow: "Sobre mí",
    role: "Graduado en Ingeniería de Software · Desarrollador Full-Stack",
    lead:
      "Graduado con BSc (Hons) en Ingeniería de Software (London Metropolitan University); construyo y pruebo aplicaciones MERN, Next.js y ASP.NET MVC — con API RESTful, control de acceso por roles, mensajería en tiempo real y funciones con IA usando LangChain y la API de Hugging Face.",
    attrs: [
      "Aprendizaje rápido",
      "Resolución de problemas",
      "Trabajo en equipo",
      "Comunicación con partes interesadas",
      "Fluido en inglés y cingalés",
    ],
  },
  stats: {
    projects: { label: "Proyectos realizados", caption: "Del e-commerce a chatbots con IA" },
<<<<<<< HEAD
=======
    aria: "Destacados",
>>>>>>> 965d327 (Personalize portfolio: CV content, EN/FR/ES i18n, animations, vibrant palette, Tailwind, hero photo✏️)
    technologies: {
      label: "Tecnologías",
      caption: "JS/TS, Python, C#, React, Node y más",
    },
    algorithms: { label: "Algoritmos NLP", caption: "En el corazón de mis chatbots" },
    years: { label: "Años programando", caption: "Desde 2023" },
  },
  services: {
    eyebrow: "Lo que hago",
    title: "Ingeniería en todo el stack — con IA donde importa",
    items: [
      {
        title: "Desarrollo web full-stack",
        description:
          "Aplicaciones web responsivas y escalables con React, Next.js, Node.js y API RESTful cuidadas — desde la base de datos hasta la interfaz.",
      },
      {
        title: "Integración de IA y NLP",
        description:
          "Funcionalidades con IA para tus productos: detección de intenciones, puntuación de confianza, flujos con LangChain e integraciones con la API de Hugging Face.",
      },
      {
        title: "Desarrollo backend y API",
        description:
          "Sistemas de servidor seguros con Express.js y ASP.NET MVC — control de acceso por roles, limitación de tasa y flujos de datos fiables.",
      },
      {
        title: "Bases de datos y pruebas automatizadas",
        description:
          "Modelado de datos en SQL y NoSQL (MongoDB, MySQL, SQLite, Redis) y confianza garantizada con suites de pruebas automatizadas y CI.",
      },
    ],
  },
  skills: {
    eyebrow: "Arsenal tecnológico",
    title: "Habilidades",
    description:
      "Selecciona una carpeta para desplegar los frameworks, lenguajes y herramientas detrás de mis proyectos.",
    itemsWord: "elementos",
    open: "Abrir",
    close: "Cerrar",
    folders: {
      frontend: {
        title: "Frontend",
        desc: "Interfaces en React y Next.js, con CSS moderno.",
      },
      backend: {
        title: "Backend",
        desc: "API RESTful, frameworks de servidor y bases de datos.",
      },
      tools: {
        title: "IA y herramientas",
        desc: "Herramientas de IA/NLP más el kit de trabajo diario.",
      },
    },
  },
  aitoolkit: {
    eyebrow: "Kit de IA y NLP",
    title: "Cómo construyo funcionalidades con IA",
    description:
      "Las técnicas detrás de mis chatbots y marketplaces con IA — desde la detección de intenciones hasta el autoaprendizaje.",
    items: [
      {
        title: "Motor de detección de intenciones",
        desc: "18 categorías de intenciones bancarias con expansión de sinónimos y puntuación de confianza — conversaciones con contexto en 5 dominios bancarios.",
      },
      {
        title: "Pipeline NLP de 9 algoritmos",
        desc: "Tokenización, stemming, normalización, detección de intenciones y autoaprendizaje — cada algoritmo evaluado en complejidad de tiempo y espacio.",
      },
      {
        title: "Modo docente autoaprendizaje",
        desc: "Las respuestas enseñadas persisten en una base de conocimientos SQLite: el asistente sigue aprendiendo de los usuarios mucho después del despliegue.",
      },
      {
        title: "LangChain y Hugging Face",
        desc: "Funcionalidades con IA en aplicaciones de producción — emparejamiento semántico y negociación asistida por chatbot en el marketplace Re-Source.",
      },
    ],
  },
  github: {
    eyebrow: "Código abierto y código",
    title: "Actividad en GitHub",
    contributionsThisYear: "Contribuciones este año",
    contributionsIn: "Contribuciones en {year}",
    contributions: "contribuciones",
    less: "Menos",
    more: "Más",
    thisYear: "Este año",
    failed: "No se pudieron cargar los datos de contribución.",
    openProfileAria: "Abrir @{user} en GitHub",
    gridAria: "Contribuciones este año",
  },
  achievements: {
    eyebrow: "Trabajos y logros",
    title: "Lo destacado de mi carrera",
    open: "abrir",
    items: [
      {
        title: "Proyecto final de carrera — Re-Source",
        desc: "Un marketplace B2B SaaS multiinquilino con IA sobre el stack MERN, validado con encuestas a empresas manufactureras de Sri Lanka y respaldado por 6 suites de pruebas.",
      },
      {
        title: "Suite de 64 pruebas con CI",
        desc: "El sistema de análisis de ventas de Sampath Food City procesa en streaming archivos CSV de millones de filas con los patrones Factory, Singleton y Command — demostrado con 64 pruebas pytest integradas en integración continua.",
      },
      {
        title: "Análisis de algoritmos NLP",
        desc: "Comparación de la complejidad de tiempo y espacio de 8 algoritmos NLP antes de diseñar el motor de detección de intenciones de 18 categorías del Smart Banking Assistant.",
      },
      {
        title: "Seguridad por defecto",
        desc: "Control de acceso por roles, cifrado de contraseñas, validación de entradas contra inyección SQL y XSS, y verificación de webhooks de pago en UniManage y The Fashion Store.",
      },
      {
        title: "Entrega de una plataforma multilingüe",
        desc: "FloodReady atiende en inglés, cingalés y tamil con reportes comunitarios moderados y auditados — construido con MERN, TypeScript y Leaflet.",
      },
      {
        title: "Second Class Upper Division",
        desc: "BSc (Hons) Software Engineering (Top-Up) en London Metropolitan University — graduado en sep. 2026, tras un Pearson BTEC Level 5 HND en Computing.",
      },
    ],
  },
  education: {
    eyebrow: "Educación",
    title: "Formación académica",
    items: [
      {
        period: "Sep 2023 – Sep 2026 · Graduado",
        title: "BSc (Hons) Software Engineering (Top-Up)",
        subtitle: "Second Class Upper Division",
        institution: "London Metropolitan University (Reino Unido) · vía ESOFT Metro Campus",
      },
      {
        period: "Sep 2023 – Sep 2025",
        title: "Pearson BTEC Level 5 HND en Computing",
        subtitle: "Ingeniería de Software",
        institution: "ESOFT Metro Campus",
      },
    ],
  },
  strengths: {
    eyebrow: "Cómo trabajo",
    title: "Lo que aporto a cada equipo",
    ariaLabel: "Fortalezas",
    provenIn: "Demostrado en",
    viewProject: "Ver proyecto",
    items: [
      {
        name: "Aprendizaje rápido",
        quote:
          "Aprendí LangChain y la API de Hugging Face y entregué dos funciones con IA — emparejamiento semántico y negociación asistida por chatbot — dentro del plazo de mi proyecto final.",
        project: "Re-Source — Marketplace B2B con IA",
      },
      {
        name: "Resolución de problemas",
        quote:
          "Diseñé un motor de detección de intenciones con 18 categorías bancarias, expansión de sinónimos y puntuación de confianza, y analicé la complejidad de tiempo y espacio de 8 algoritmos NLP para optimizar el pipeline.",
        project: "Smart Banking Assistant — Chatbot con IA",
      },
      {
        name: "Trabajo en equipo",
        quote:
          "Construí el módulo de Docentes de UniManage junto a 3 compañeros en un flujo ágil, entregando 11 funciones docentes, desde la asignación de cursos hasta la calificación y la mensajería.",
        project: "UniManage — Sistema de gestión de cursos",
      },
      {
        name: "Comunicación con partes interesadas",
        quote:
          "Realicé encuestas a empresas manufactureras de Sri Lanka y traduje sus procesos industriales reales en funcionalidades de producto para el marketplace.",
        project: "Re-Source — Proyecto final de carrera",
      },
      {
        name: "Gran flexibilidad",
        quote:
          "Cómodo en todo el stack — frontends React, API de Node.js y Express, modelado con MongoDB, webhooks de pago de PayHere e infraestructura Redis con Docker.",
        project: "The Fashion Store — E-commerce",
      },
    ],
  },
  footer: {
    navigation: "Navegación",
    projects: "Proyectos",
    skills: "Habilidades",
    githubActivity: "Actividad en GitHub",
    cv: "CV / Resumen",
    connect: "Conectar",
    workspace: "Espacio de trabajo",
    location: "Colombo, Sri Lanka · UTC+5:30",
    openToWork: "git: abierto a oportunidades",
    getInTouch: "Contáctame",
    cliLabel: "Ejecuta un comando o copia mi correo.",
    cliPlaceholder: "mahera.keshan0@gmail.com o 'help'",
    copy: "COPIAR",
    rights: "© 2026 Mahera Keshan. Todos los derechos reservados.",
    cvLink: "CV",
  },
  cv: {
    label: "Curriculum Vitae",
    role: "Graduado en Ingeniería de Software | Desarrollador Full-Stack",
    summary: "Resumen profesional",
    summaryText:
      "Graduado en Ingeniería de Software (BSc (Hons), London Metropolitan University) en busca de prácticas de ingeniería de software full-stack o enfocadas en IA. He construido y probado aplicaciones MERN, Next.js y ASP.NET MVC con API RESTful, control de acceso por roles, mensajería en tiempo real y funciones con IA usando LangChain y la API de Hugging Face.",
    education: "Educación",
    educationItems: [
      "BSc (Hons) Software Engineering (Top-Up) — Second Class Upper Division | Graduado sep. 2026",
      "Pearson BTEC Level 5 HND en Computing (Ingeniería de Software) | sep 2023 - sep 2025",
    ],
    educationInstitutions: [
      "London Metropolitan University (Reino Unido) — vía ESOFT Metro Campus",
      "ESOFT Metro Campus",
    ],
    technicalSkills: "Habilidades técnicas",
    skillGroups: [
      {
        label: "Programación y fundamentos",
        items: "JavaScript, TypeScript, Python, C#, POO, estructuras de datos y algoritmos",
      },
      { label: "Desarrollo frontend", items: "React, Next.js, HTML, CSS, Tailwind CSS" },
      { label: "Desarrollo backend", items: "Node.js, Express.js, ASP.NET MVC, API RESTful" },
      {
        label: "IA / NLP",
        items: "LangChain, API de Hugging Face, NLP, detección de intenciones, puntuación de confianza",
      },
      {
        label: "Bases de datos y ORM",
        items: "SQL, MongoDB, MySQL, SQLite, Entity Framework, Redis, Mongoose",
      },
      {
        label: "Herramientas y prácticas",
        items: "Git, Postman, Socket.io, Figma, metodología ágil, Docker, Vitest, pruebas unitarias",
      },
    ],
    projects: "Proyectos",
    githubWord: "GitHub",
    projectItems: [
      {
        title: "The Fashion Store — Plataforma e-commerce MERN",
        meta: "Proyecto personal | 2026 - presente",
        bullets: [
          "Desarrollo de una plataforma de comercio electrónico full-stack con API RESTful usando React, Node.js, Express.js y MongoDB.",
          "Implementación de catálogo de productos, carrito, lista de deseos y gestión de pedidos.",
          "Integración de pagos sandbox de PayHere con verificación segura de webhooks.",
          "Implementación de limitación de tasa con Redis sobre infraestructura Redis con Docker.",
          "Fortalecimiento de la seguridad de la API, las pruebas automatizadas, el rendimiento de la base de datos y la fiabilidad.",
        ],
      },
      {
        title: "Smart Banking Assistant — Chatbot con IA",
        meta: "Abr 2026 - may 2026",
        bullets: [
          "Creación de una aplicación bancaria conversacional full-stack que cubre 5 dominios con Next.js 15, React, TypeScript, Tailwind CSS y SQLite.",
          "Aplicación de 9 algoritmos de NLP/IA — tokenización, stemming, detección de intenciones y autoaprendizaje — en el pipeline de procesamiento de lenguaje.",
          "Diseño de un motor de detección de intenciones con 18 categorías bancarias, expansión de sinónimos y puntuación de confianza.",
          "Añadí un modo Docente que persiste las respuestas aprendidas en una base de conocimientos SQLite y permite el aprendizaje continuo.",
          "Diseño del manejo contextual de seguimiento en conversaciones bancarias y análisis de complejidad de tiempo y espacio de 8 algoritmos NLP.",
        ],
      },
      {
        title: "Re-Source — Marketplace B2B SaaS con IA",
        meta: "Proyecto final de carrera | nov 2025 - abr 2026",
        bullets: [
          "Construcción de un marketplace B2B multiinquilino (MongoDB, Express.js, React, Node.js) con API RESTful y acceso multiorganización seguro.",
          "Integración de LangChain y la API de Hugging Face para 2 funciones con IA: emparejamiento semántico y negociación asistida por chatbot.",
          "Habilitación de negociación y mensajería en tiempo real con Socket.io.",
          "Validación de autenticación, búsqueda con IA, procesamiento de pedidos, mensajería en tiempo real y flujos de administración con 6 suites de pruebas.",
          "Seguimiento de 2 métricas de sostenibilidad: reducción de CO2 y desvío de residuos.",
          "Encuestas a empresas manufactureras de Sri Lanka durante el análisis de requisitos para alinear las funciones con las necesidades industriales.",
        ],
      },
      {
        title: "UniManage — Módulo de Docentes, sistema de gestión de cursos",
        meta: "Proyecto de equipo | ene 2026 - mar 2026",
        bullets: [
          "Construcción del módulo de Docentes con ASP.NET MVC, C#, MySQL y Entity Framework como parte de un equipo de 4.",
          "Seguridad en la autenticación docente con control de acceso por roles y cifrado de contraseñas.",
          "Entrega de 11 funciones docentes: asignación de cursos, subida de materiales, creación de tareas, seguimiento de entregas, calificación, feedback y mensajería.",
          "Diseño de 3 diagramas de sistema (ER, clases y casos de uso) y validación de entradas frente a inyección SQL y XSS.",
        ],
      },
    ],
    personalAttributes: "Atributos personales",
    softSkills: "Habilidades blandas: ",
    softSkillsText:
      "Aprendizaje rápido, gran flexibilidad, resolución de problemas, trabajo en equipo, comunicación con partes interesadas",
    languages: "Idiomas: ",
    languagesText: "Fluido en inglés y cingalés",
    backToPortfolio: "Volver al portafolio",
    cvTitle: "CV / Resumen — Mahera Keshan",
    cvDescription:
      "Curriculum vitae de Mahera Keshan — graduado en Ingeniería de Software y desarrollador Full-Stack (React, Next.js, Node.js, ASP.NET, IA/NLP).",
  },
};

export const dictionaries: Record<Locale, Dict> = { en, fr, es };

export function getDict(locale: string): Dict {
  return dictionaries[locale as Locale] ?? dictionaries[defaultLocale];
}
