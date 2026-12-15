export const site = {
  name: "Abdalla Ahmed",
  title: "Abdalla Ahmed | Full Stack Developer",
  description:
    "Portfolio of Abdalla Ahmed, a Full Stack Developer specializing in React, Next.js, and modern web technologies.",
  url: "https://www.abdallaahmed.icu",
  email: "info@abdallaahmed.icu",
  calUrl: "https://cal.com/abdullah-ahmed-ssjoni",
  whatsappUrl: "https://api.whatsapp.com/send?phone=2001024131345",
  github: "abdalla-3077",
  linkedin: "https://www.linkedin.com/in/abdalla-ahmed-int/",
  twitter: "https://twitter.com/abdalla_3077",
  careerStart: 2020,
} as const;

// Public APIs the page reads from (all optional - the UI falls back to bundled data).
export const api = {
  status: "https://portfolio-status-api.abd0102413.workers.dev/status",
  githubContributions: `https://github-contributions-api.jogruber.de/v4/${site.github}`,
  huggingFaceModels: `https://huggingface.co/api/models?author=${site.github}`,
} as const;
