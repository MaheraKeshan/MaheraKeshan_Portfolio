export type ProjectIcon = "smartphone" | "briefcase" | "brain";

export interface Project {
  slug: string;
  title: string;
  category: string;
  icon: ProjectIcon;
  year: string;
  description: string;
  logo: string; // file in /public/logos/projects
  repo: string;
  theme: {
    skyA: string;
    skyB: string;
    skyC: string;
    accent: string;
    bezelDark: string;
    bezelLight: string;
  };
}

export const projects: Project[] = [
  {
    slug: "the-fashion-store",
    title: "The Fashion Store — MERN E-commerce Platform",
    category: "MERN E-commerce",
    icon: "briefcase",
    year: "2026",
    description:
      "A full-stack e-commerce platform with product catalog, cart, wishlist and order management, PayHere sandbox payments with secure webhook verification, and Redis-backed rate limiting on Dockerized infrastructure.",
    logo: "/logos/projects/the-fashion-store.svg",
    repo: "https://github.com/MaheraKeshan/the-fashion-store",
    theme: {
      skyA: "#2b0d14",
      skyB: "#9f1239",
      skyC: "#fb7185",
      accent: "#fecdd3",
      bezelDark: "#230a11",
      bezelLight: "#f3dde1",
    },
  },
  {
    slug: "smart-banking-assistant",
    title: "Smart Banking Assistant — AI Chatbot",
    category: "AI Chatbot · NLP",
    icon: "brain",
    year: "2026",
    description:
      "A conversational banking application covering 5 banking domains, powered by 9 NLP algorithms — an intent detection engine across 18 categories with synonym expansion, confidence scoring, and a self-learning Teach Mode backed by SQLite.",
    logo: "/logos/projects/smart-banking-assistant.svg",
    repo: "https://github.com/MaheraKeshan/Smart-Banking-Assistant-AI-Chatbot",
    theme: {
      skyA: "#0a1628",
      skyB: "#1d4ed8",
      skyC: "#60a5fa",
      accent: "#bfdbfe",
      bezelDark: "#0b1526",
      bezelLight: "#dae3f1",
    },
  },
  {
    slug: "re-source",
    title: "Re-Source — AI-Powered B2B SaaS Marketplace",
    category: "B2B SaaS · AI",
    icon: "brain",
    year: "2025–26",
    description:
      "Final year project: a multi-tenant B2B marketplace where one organization's waste stream becomes another's input. LangChain and the Hugging Face API power semantic matchmaking and chatbot-assisted negotiation, with real-time messaging over Socket.io.",
    logo: "/logos/projects/re-source.svg",
    repo: "https://github.com/MaheraKeshan/Re-Source-AI-Powered-B2B-SaaS-Marketplace-Frontend-",
    theme: {
      skyA: "#07231a",
      skyB: "#047857",
      skyC: "#34d399",
      accent: "#a7f3d0",
      bezelDark: "#061d15",
      bezelLight: "#d8ece3",
    },
  },
  {
    slug: "unimanage",
    title: "UniManage — Course Management System",
    category: "Web Application · Team",
    icon: "briefcase",
    year: "2026",
    description:
      "The Lecturer Module of a university course management system built with ASP.NET MVC, C#, MySQL and Entity Framework as part of a 4-member team — role-based access control and 11 lecturer features from course allocation to grading and messaging.",
    logo: "/logos/projects/unimanage.svg",
    repo: "https://github.com/MaheraKeshan/UniManage-Course-Management-System",
    theme: {
      skyA: "#151238",
      skyB: "#4338ca",
      skyC: "#818cf8",
      accent: "#c7d2fe",
      bezelDark: "#12102e",
      bezelLight: "#dee0f2",
    },
  },
  {
    slug: "floodready",
    title: "FloodReady — Community Disaster Reporting",
    category: "Community Platform",
    icon: "smartphone",
    year: "2026",
    description:
      "Moderated community flood and road-condition reporting for Sri Lanka — MERN + TypeScript + Leaflet with report freshness expiry, audit-logged moderation, and multilingual support in English, Sinhala and Tamil.",
    logo: "/logos/projects/floodready.svg",
    repo: "https://github.com/MaheraKeshan/FloodReady---Community-disaster-reporting",
    theme: {
      skyA: "#06222b",
      skyB: "#0e7490",
      skyC: "#22d3ee",
      accent: "#a5f3fc",
      bezelDark: "#071c23",
      bezelLight: "#d7e8ed",
    },
  },
  {
    slug: "sampath-sales-analysis",
    title: "Sampath Food City Sales Analysis",
    category: "Data Analytics · Python",
    icon: "briefcase",
    year: "2026",
    description:
      "A secure command-line sales analysis system for a supermarket network — streaming CSV processing for million-row files with Factory, Singleton and Command patterns, PBKDF2-secured login, and a 64-test pytest suite with CI.",
    logo: "/logos/projects/sampath-sales-analysis.svg",
    repo: "https://github.com/MaheraKeshan/sampath-food-city-sales-analysis",
    theme: {
      skyA: "#1e1033",
      skyB: "#6d28d9",
      skyC: "#a78bfa",
      accent: "#ddd6fe",
      bezelDark: "#190d2b",
      bezelLight: "#e2dcf0",
    },
  },
];
