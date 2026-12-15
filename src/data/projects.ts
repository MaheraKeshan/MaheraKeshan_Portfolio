export type ProjectIcon = "smartphone" | "briefcase" | "brain";

export interface Project {
  slug: string;
  title: string;
  category: string;
  icon: ProjectIcon;
  year: string;
  description: string;
  logo: string; // file in /public/logos/projects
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
    slug: "musicify",
    title: "Musicify — Visual Music Universe",
    category: "Web Application",
    icon: "smartphone",
    year: "2026",
    description:
      "A music discovery experience where every search restyles the entire interface to match the song's genre, era, and mood.",
    logo: "/logos/projects/musicify.png",
    theme: {
      skyA: "#16082e",
      skyB: "#4c1d95",
      skyC: "#a855f7",
      accent: "#d8b4fe",
      bezelDark: "#120c22",
      bezelLight: "#ddd6ee",
    },
  },
  {
    slug: "elementa",
    title: "Elementa — Periodic Table Explorer",
    category: "Web Application",
    icon: "smartphone",
    year: "2026",
    description:
      "An interactive periodic table explorer that lets you browse all 119 elements, search and filter by property, compare elements side by side, and explore 3D atom models.",
    logo: "/logos/projects/elementa.png",
    theme: {
      skyA: "#151738",
      skyB: "#3730a3",
      skyC: "#60a5fa",
      accent: "#93c5fd",
      bezelDark: "#101228",
      bezelLight: "#d5dcf0",
    },
  },
  {
    slug: "inright-crm",
    title: "InRight CRM — Travel Agency Lead Management",
    category: "Enterprise CRM / SaaS",
    icon: "briefcase",
    year: "2026",
    description:
      "A production-grade, Arabic-first CRM built for travel agencies. Features lead management, AI-powered assistants, employee attendance tracking, encrypted backups, and granular role-based permissions — all in a mobile-first RTL interface.",
    logo: "/logos/projects/inright-crm.png",
    theme: {
      skyA: "#09192e",
      skyB: "#0369a1",
      skyC: "#38bdf8",
      accent: "#7dd3fc",
      bezelDark: "#0b1523",
      bezelLight: "#d2e2ee",
    },
  },
  {
    slug: "khamsat-sniper",
    title: "Khamsat Sniper",
    category: "Chrome Extension & AI",
    icon: "brain",
    year: "2026",
    description:
      "AI-powered Chrome extension that scans Khamsat.com requests, matches them to your skills, and generates professional Arabic proposals.",
    logo: "/logos/projects/khamsat-sniper.png",
    theme: {
      skyA: "#1c1409",
      skyB: "#78350f",
      skyC: "#f59e0b",
      accent: "#fcd34d",
      bezelDark: "#18130d",
      bezelLight: "#e7ded0",
    },
  },
  {
    slug: "everyday",
    title: "Everyday",
    category: "Mobile Application",
    icon: "smartphone",
    year: "2026",
    description:
      "A personal daily journal where each day gets its own capsule collecting photos, voice recordings, locations, tasks, and today's song.",
    logo: "/logos/projects/everyday.png",
    theme: {
      skyA: "#180d08",
      skyB: "#7c2d12",
      skyC: "#fb923c",
      accent: "#fdba74",
      bezelDark: "#16100d",
      bezelLight: "#e8dbd2",
    },
  },
  {
    slug: "helix",
    title: "Helix",
    category: "Desktop App",
    icon: "smartphone",
    year: "2026",
    description:
      "Local-first, offline-capable Wikipedia reader and knowledge management desktop app with AI chat companion, knowledge graph, and full 5-language support including Arabic RTL.",
    logo: "/logos/projects/helix.png",
    theme: {
      skyA: "#14161b",
      skyB: "#334155",
      skyC: "#94a3b8",
      accent: "#e2e8f0",
      bezelDark: "#121418",
      bezelLight: "#d9dde4",
    },
  },
];
