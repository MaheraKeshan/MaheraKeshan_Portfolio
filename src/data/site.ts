export const site = {
  name: "Mahera Keshan",
  title: "Mahera Keshan | Full-Stack Developer",
  description:
    "Portfolio of Mahera Keshan, a Software Engineering graduate and Full-Stack Developer specializing in React, Next.js, Node.js, ASP.NET and AI-powered features.",
  url: "https://github.com/MaheraKeshan",
  email: "mahera.keshan0@gmail.com",
  phone: "+94 77 600 6217",
  location: "Colombo, Sri Lanka",
  github: "MaheraKeshan",
  linkedin: "https://www.linkedin.com/in/mahera-keshan-4611a632b",
  careerStart: 2023,
} as const;

// Public APIs the page reads from (all optional - the UI falls back to bundled data).
export const api = {
  githubContributions: `https://github-contributions-api.jogruber.de/v4/${site.github}`,
} as const;
