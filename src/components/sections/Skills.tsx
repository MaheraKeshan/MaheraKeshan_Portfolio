"use client";

import { useState } from "react";
import { Reveal, Stagger } from "@/components/anim";
import type { Dict } from "@/data/i18n";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
const SIMPLE = "https://cdn.simpleicons.org/";

type Pill = { name: string; icon: string; invert?: boolean };

interface Folder {
  key: "frontend" | "backend" | "tools";
  title: string;
  desc: string;
  count: string;
  accent: string;
  tabIcon: React.ReactNode;
  peeks: Pill[];
  pills: Pill[];
}

const MONITOR_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-monitor"
    aria-hidden="true"
  >
    {" "}
    <rect width="20" height="14" x="2" y="3" rx="2"></rect>{" "}
    <line x1="8" x2="16" y1="21" y2="21"></line>{" "}
    <line x1="12" x2="12" y1="17" y2="21"></line>
  </svg>
);

const SERVER_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-server"
    aria-hidden="true"
  >
    {" "}
    <rect width="20" height="8" x="2" y="2" rx="2" ry="2"></rect>{" "}
    <rect width="20" height="8" x="2" y="14" rx="2" ry="2"></rect>{" "}
    <line x1="6" x2="6.01" y1="6" y2="6"></line>{" "}
    <line x1="6" x2="6.01" y1="18" y2="18"></line>
  </svg>
);

const WRENCH_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-wrench"
    aria-hidden="true"
  >
    {" "}
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
  </svg>
);

const folders: Folder[] = [
  {
    key: "frontend",
    title: "Frontend",
    desc: "Interfaces in React & Next.js, styled with modern CSS.",
    count: "01 · 07",
    accent: "var(--primary)",
    tabIcon: MONITOR_ICON,
    peeks: [
      { name: "React", icon: `${DEVICON}react/react-original.svg` },
      {
        name: "Next.js",
        icon: `${DEVICON}nextjs/nextjs-original.svg`,
        invert: true,
      },
      { name: "Tailwind CSS", icon: `${DEVICON}tailwindcss/tailwindcss-original.svg` },
      { name: "HTML", icon: `${DEVICON}html5/html5-original.svg` },
      { name: "CSS", icon: `${DEVICON}css3/css3-original.svg` },
      { name: "TypeScript", icon: `${DEVICON}typescript/typescript-original.svg` },
    ],
    pills: [
      { name: "JavaScript", icon: `${DEVICON}javascript/javascript-original.svg` },
      { name: "TypeScript", icon: `${DEVICON}typescript/typescript-original.svg` },
      { name: "React", icon: `${DEVICON}react/react-original.svg` },
      {
        name: "Next.js",
        icon: `${DEVICON}nextjs/nextjs-original.svg`,
        invert: true,
      },
      { name: "HTML", icon: `${DEVICON}html5/html5-original.svg` },
      { name: "CSS", icon: `${DEVICON}css3/css3-original.svg` },
      { name: "Tailwind CSS", icon: `${DEVICON}tailwindcss/tailwindcss-original.svg` },
    ],
  },
  {
    key: "backend",
    title: "Backend",
    desc: "RESTful APIs, server-side frameworks and data stores.",
    count: "02 · 08",
    accent: "var(--secondary)",
    tabIcon: SERVER_ICON,
    peeks: [
      { name: "Node.js", icon: `${DEVICON}nodejs/nodejs-original.svg` },
      {
        name: "Express",
        icon: `${DEVICON}express/express-original.svg`,
        invert: true,
      },
      { name: "ASP.NET", icon: `${DEVICON}dotnetcore/dotnetcore-original.svg` },
      { name: "MongoDB", icon: `${DEVICON}mongodb/mongodb-original.svg` },
      { name: "MySQL", icon: `${DEVICON}mysql/mysql-original.svg` },
      { name: "Redis", icon: `${DEVICON}redis/redis-original.svg` },
    ],
    pills: [
      { name: "Node.js", icon: `${DEVICON}nodejs/nodejs-original.svg` },
      {
        name: "Express.js",
        icon: `${DEVICON}express/express-original.svg`,
        invert: true,
      },
      { name: "ASP.NET MVC", icon: `${DEVICON}dotnetcore/dotnetcore-original.svg` },
      { name: "MongoDB", icon: `${DEVICON}mongodb/mongodb-original.svg` },
      { name: "MySQL", icon: `${DEVICON}mysql/mysql-original.svg` },
      { name: "SQLite", icon: `${DEVICON}sqlite/sqlite-original.svg` },
      { name: "Redis", icon: `${DEVICON}redis/redis-original.svg` },
      { name: "Mongoose", icon: `${SIMPLE}mongoose`, invert: true },
    ],
  },
  {
    key: "tools",
    title: "AI & Tools",
    desc: "AI/NLP tooling plus the everyday workflow toolkit.",
    count: "03 · 08",
    accent: "var(--warning)",
    tabIcon: WRENCH_ICON,
    peeks: [
      { name: "LangChain", icon: `${SIMPLE}langchain`, invert: true },
      { name: "Hugging Face", icon: `${SIMPLE}huggingface` },
      { name: "Git", icon: `${DEVICON}git/git-original.svg` },
      { name: "Docker", icon: `${DEVICON}docker/docker-original.svg` },
      { name: "Postman", icon: `${DEVICON}postman/postman-original.svg` },
      { name: "Figma", icon: `${DEVICON}figma/figma-original.svg` },
    ],
    pills: [
      { name: "LangChain", icon: `${SIMPLE}langchain`, invert: true },
      { name: "Hugging Face", icon: `${SIMPLE}huggingface` },
      { name: "Socket.io", icon: `${DEVICON}socketio/socketio-original.svg` },
      { name: "Git", icon: `${DEVICON}git/git-original.svg` },
      { name: "Docker", icon: `${DEVICON}docker/docker-original.svg` },
      { name: "Postman", icon: `${DEVICON}postman/postman-original.svg` },
      { name: "Figma", icon: `${DEVICON}figma/figma-original.svg` },
      { name: "Vitest", icon: `${DEVICON}vitest/vitest-original.svg` },
    ],
  },
];

const PEEK_LAYOUT = [
  { start: "15%", bottom: "80%", rot: "-15deg", scale: "0.92", idx: "0", z: "1" },
  { start: "28%", bottom: "85%", rot: "-9deg", scale: "0.97", idx: "1", z: "2" },
  { start: "41%", bottom: "87%", rot: "-3deg", scale: "1.02", idx: "2", z: "3" },
  { start: "54%", bottom: "84%", rot: "4deg", scale: "1.04", idx: "3", z: "4" },
  { start: "69%", bottom: "71%", rot: "10deg", scale: "0.98", idx: "4", z: "3" },
  { start: "83%", bottom: "58%", rot: "16deg", scale: "0.93", idx: "5", z: "2" },
];

const PILL_LAYOUT = [
  { rot: "-2.7deg", arch: "4.5px", idx: "6" },
  { rot: "1.5deg", arch: "0px", idx: "7" },
  { rot: "5.7deg", arch: "4.5px", idx: "8" },
  { rot: "-5.6deg", arch: "4.5px", idx: "3" },
  { rot: "-1.4deg", arch: "0px", idx: "4" },
  { rot: "2.8deg", arch: "4.5px", idx: "5" },
  { rot: "-4.2deg", arch: "4.5px", idx: "0" },
  { rot: "0deg", arch: "0px", idx: "1" },
  { rot: "4.2deg", arch: "4.5px", idx: "2" },
];

function rowsOf(pills: Pill[]): Pill[][] {
  const rows: Pill[][] = [];
  for (let i = 0; i < pills.length; i += 3) rows.push(pills.slice(i, i + 3));
  return rows;
}

function logoClass(base: string, invert?: boolean) {
  return `${base}${invert ? " stack-item-logo--dark-invert" : ""}`;
}

export default function Skills({ dict }: { dict: Dict }) {
  // Which folder is fanned out (null = all closed). The middle slot keeps its raised offset on desktop.
  const [open, setOpen] = useState<number | null>(0);
  const slotClass = (i: number) =>
    ["sfolder-slot", open === i ? "is-open" : "", i === 1 ? "is-raised" : ""]
      .filter(Boolean)
      .join(" ");

  return (
    <section id="skills" className="stack-section scroll-mt-28 relative z-10">
      {" "}
      <div className="portfolio-container">
        {" "}
        <Stagger>
          {" "}
          <Reveal>
            <div className="portfolio-section-heading">
              {" "}
              <span className="portfolio-eyebrow">{dict.skills.eyebrow}</span>{" "}
              <h2 className="portfolio-section-title">{dict.skills.title}</h2>{" "}
              <p className="portfolio-section-description">
                {" "}
                {dict.skills.description}{" "}
              </p>{" "}
            </div>
          </Reveal>{" "}
        </Stagger>
        <Stagger>
          <Reveal>
            <div className="sfolder-stage">
          {folders.map((f, i) => (
            <div
              key={f.key}
              className={slotClass(i)}
              style={{ "--folder-accent": f.accent } as React.CSSProperties}
            >
              {" "}
              <div className="sfolder-unit">
                {" "}
                <div className="sfolder-box">
                  {" "}
                  <div className="sfolder-aura" aria-hidden="true"></div>{" "}
                  <div className="sfolder-peek" aria-hidden="true">
                    {" "}
                    {f.peeks.map((p, j) => (
                      <span
                        key={p.name}
                        className="sfolder-peek-tile"
                        style={
                          {
                            "--peek-start": PEEK_LAYOUT[j].start,
                            "--peek-bottom": PEEK_LAYOUT[j].bottom,
                            "--peek-rot": PEEK_LAYOUT[j].rot,
                            "--peek-scale": PEEK_LAYOUT[j].scale,
                            "--peek-idx": PEEK_LAYOUT[j].idx,
                            zIndex: PEEK_LAYOUT[j].z,
                          } as React.CSSProperties
                        }
                      >
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          width="26"
                          height="26"
                          decoding="async"
                          data-nimg="1"
                          className={logoClass(
                            "stack-item-logo sfolder-peek-logo",
                            p.invert,
                          )}
                          style={{ color: "transparent" }}
                          src={p.icon}
                        />
                      </span>
                    ))}{" "}
                  </div>{" "}
                  <div
                    id={`skills-${f.key}`}
                    className="sfolder-cloud"
                    aria-hidden={open !== i}
                    role="region"
                    aria-label={dict.skills.folders[f.key].title}
                  >
                    {" "}
                    {rowsOf(f.pills).map((row, r) => (
                      <div key={r} className="sfolder-cloud-row">
                        {" "}
                        {row.map((p, c) => {
                          const L = PILL_LAYOUT[r * 3 + c];
                          return (
                            <span
                              key={p.name}
                              className="sfolder-pill"
                              title={p.name}
                              style={
                                {
                                  "--pill-rot": L.rot,
                                  "--pill-arch": L.arch,
                                  "--pill-idx": L.idx,
                                } as React.CSSProperties
                              }
                            >
                              <img
                                alt=""
                                aria-hidden="true"
                                loading="lazy"
                                width="18"
                                height="18"
                                decoding="async"
                                data-nimg="1"
                                className={logoClass(
                                  "stack-item-logo sfolder-pill-logo",
                                  p.invert,
                                )}
                                style={{ color: "transparent" }}
                                src={p.icon}
                              />
                              <span className="sfolder-pill-name">{p.name}</span>
                            </span>
                          );
                        })}{" "}
                      </div>
                    ))}{" "}
                  </div>{" "}
                  <button
                    type="button"
                    className="sfolder-pocket"
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? null : i)}
                    aria-controls={`skills-${f.key}`}
                  >
                    {" "}
                    <svg
                      className="sfolder-svg"
                      viewBox="0 0 340 184"
                      fill="none"
                      aria-hidden="true"
                    >
                      {" "}
                      <path
                        className="sfolder-svg-shape"
                        d="M 1 22 A 21 21 0 0 1 22 1 L 176 1 C 226 1 226 57 276 57 L 318 57 A 21 21 0 0 1 339 78 L 339 162 A 21 21 0 0 1 318 183 L 22 183 A 21 21 0 0 1 1 162 Z"
                      ></path>
                    </svg>
                    <span className="sfolder-content">
                      <span className="sfolder-tab">
                        <span className="sfolder-tab-icon" aria-hidden="true">
                          {f.tabIcon}
                        </span>
                        <span className="sfolder-tab-title">
                          {dict.skills.folders[f.key].title}
                        </span>
                      </span>
                      <span className="sfolder-body">
                        <span className="sfolder-desc">
                          {dict.skills.folders[f.key].desc}
                        </span>
                        <span className="sfolder-meta">
                          <span className="sfolder-count">
                            {f.count} {dict.skills.itemsWord}
                          </span>
                          <span className="sfolder-action">
                            <span>
                              {open === i ? dict.skills.close : dict.skills.open}
                            </span>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-plus sfolder-action-icon"
                              aria-hidden="true"
                            >
                              {" "}
                              <path d="M5 12h14"></path>{" "}
                              <path d="M12 5v14"></path>
                            </svg>
                          </span>
                        </span>
                      </span>
                    </span>{" "}
                  </button>{" "}
                </div>{" "}
              </div>{" "}
            </div>
          ))}
        </div>
          </Reveal>
        </Stagger>{" "}
      </div>{" "}
    </section>
  );
}
