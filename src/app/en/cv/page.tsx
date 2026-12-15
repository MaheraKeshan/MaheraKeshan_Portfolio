import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/sections/Header";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "CV / Resume — Mahera Keshan",
  description:
    "Curriculum vitae of Mahera Keshan — Software Engineering graduate and Full-Stack Developer (React, Next.js, Node.js, ASP.NET, AI/NLP).",
};

const skillGroups = [
  {
    label: "Programming & Fundamentals",
    items:
      "JavaScript, TypeScript, Python, C#, OOP, Data Structures & Algorithms",
  },
  {
    label: "Frontend Development",
    items: "React, Next.js, HTML, CSS, Tailwind CSS",
  },
  {
    label: "Backend Development",
    items: "Node.js, Express.js, ASP.NET MVC, RESTful APIs",
  },
  {
    label: "AI / NLP",
    items:
      "LangChain, Hugging Face API, NLP, Intent Detection, Confidence Scoring",
  },
  {
    label: "Databases & ORM",
    items: "SQL, MongoDB, MySQL, SQLite, Entity Framework, Redis, Mongoose",
  },
  {
    label: "Tools & Practices",
    items:
      "Git, Postman, Socket.io, Figma, Agile Methodology, Docker, Vitest, Unit Testing",
  },
];

const cvProjects = [
  {
    title: "The Fashion Store — MERN E-commerce Platform",
    meta: "Personal Project | 2026 - Present",
    href: "https://github.com/MaheraKeshan/the-fashion-store",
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
    href: "https://github.com/MaheraKeshan/Smart-Banking-Assistant-AI-Chatbot",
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
    href: "https://github.com/MaheraKeshan/Re-Source-AI-Powered-B2B-SaaS-Marketplace-Frontend-",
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
    href: "https://github.com/MaheraKeshan/UniManage-Course-Management-System",
    bullets: [
      "Built the Lecturer Module using ASP.NET MVC, C#, MySQL, and Entity Framework as part of a 4-member team.",
      "Secured lecturer authentication with role-based access control and password encryption, restricting access to lecturer-specific functionality.",
      "Delivered 11 lecturer-facing features, including course allocation, material uploads, assignment creation, submission tracking, grading, feedback, and messaging.",
      "Designed 3 system diagrams (ER, class, and use case) and applied input validation to address SQL injection and XSS risks.",
    ],
  },
];

export default function CvPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans transition-colors duration-300 relative">
      <a href="#cv" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="cv" className="relative">
        <div className="portfolio-container pt-28 pb-16 md:pt-32 md:pb-24">
          <span className="portfolio-eyebrow">Curriculum Vitae</span>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mt-3">
            {site.name}
          </h1>
          <p className="text-lg md:text-xl text-muted mt-2">
            Software Engineering Graduate | Full-Stack Developer
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
            <span>{site.location}</span>
            <span aria-hidden="true" className="opacity-50">·</span>
            <a
              href={`mailto:${site.email}`}
              className="hover:text-primary hover:underline underline-offset-4 transition-colors"
            >
              {site.email}
            </a>
            <span aria-hidden="true" className="opacity-50">·</span>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="hover:text-primary hover:underline underline-offset-4 transition-colors"
            >
              {site.phone}
            </a>
            <span aria-hidden="true" className="opacity-50">·</span>
            <a
              href={`https://github.com/${site.github}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary hover:underline underline-offset-4 transition-colors"
            >
              github.com/{site.github}
            </a>
            <span aria-hidden="true" className="opacity-50">·</span>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary hover:underline underline-offset-4 transition-colors"
            >
              linkedin.com/in/mahera-keshan-4611a632b
            </a>
          </div>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-foreground border-b border-border pb-2">
              Professional Summary
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted max-w-[75ch]">
              Software Engineering graduate (BSc (Hons), London Metropolitan
              University) seeking a full-stack or AI-focused software
              engineering internship. Built and tested MERN, Next.js and ASP.NET
              MVC applications featuring RESTful APIs, role-based access
              control, real-time messaging and AI-powered features using
              LangChain and the Hugging Face API.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-foreground border-b border-border pb-2">
              Education
            </h2>
            <div className="mt-6 flex flex-col gap-8">
              <div className="flex flex-col gap-1">
                <span className="text-base font-bold text-foreground">
                  BSc (Hons) Software Engineering (Top-Up) — Second Class Upper
                  Division | Graduated Sep 2026
                </span>
                <span className="text-sm text-muted">
                  London Metropolitan University (UK) — via ESOFT Metro Campus
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-base font-bold text-foreground">
                  Pearson BTEC Level 5 HND in Computing (Software Engineering) |
                  Sep 2023 - Sep 2025
                </span>
                <span className="text-sm text-muted">ESOFT Metro Campus</span>
              </div>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-foreground border-b border-border pb-2">
              Technical Skills
            </h2>
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-5">
              {skillGroups.map((g) => (
                <div key={g.label} className="flex flex-col gap-1">
                  <span className="text-sm font-bold text-foreground">
                    {g.label}
                  </span>
                  <span className="text-sm leading-relaxed text-muted">
                    {g.items}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-foreground border-b border-border pb-2">
              Projects
            </h2>
            <div className="mt-8 flex flex-col gap-10">
              {cvProjects.map((p) => (
                <div key={p.title} className="flex flex-col gap-2">
                  <span className="text-base font-bold text-foreground">
                    {p.title}{" "}
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary hover:underline underline-offset-4"
                    >
                      GitHub
                    </a>
                  </span>
                  <span className="text-sm text-muted">{p.meta}</span>
                  <ul className="list-disc ms-5 flex flex-col gap-1.5">
                    {p.bullets.map((b) => (
                      <li
                        key={b}
                        className="text-sm leading-relaxed text-muted"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-foreground border-b border-border pb-2">
              Personal Attributes
            </h2>
            <div className="mt-6 flex flex-col gap-2">
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-bold text-foreground">Soft Skills: </span>
                Fast Learner, Highly Flexible, Problem Solving, Team
                Collaboration, Stakeholder Communication
              </p>
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-bold text-foreground">Languages: </span>
                Fluent in English and Sinhala
              </p>
            </div>
          </section>

          <div className="mt-14">
            <Link
              href="/en"
              className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary touch-manipulation select-none active:scale-[0.97] bg-primary text-primary-foreground hover:bg-primary-strong shadow-lg shadow-primary/20"
            >
              Back to portfolio
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
