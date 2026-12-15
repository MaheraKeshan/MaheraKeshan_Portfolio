"use client";

import { useState } from "react";

const COUNT = 5;

type Strength = {
  name: string;
  initials: string;
  quote: string;
  project: string;
  href: string;
};

const strengths: Strength[] = [
  {
    name: "Fast Learner",
    initials: "RS",
    quote:
      "Picked up LangChain and the Hugging Face API and shipped two AI-driven features — semantic matchmaking and chatbot-assisted negotiation — inside my final year project timeline.",
    project: "Re-Source — AI B2B Marketplace",
    href: "https://github.com/MaheraKeshan/Re-Source-AI-Powered-B2B-SaaS-Marketplace-Frontend-",
  },
  {
    name: "Problem Solving",
    initials: "SB",
    quote:
      "Engineered an intent detection engine covering 18 banking intent categories with synonym expansion and confidence scoring, and analyzed time and space complexity across 8 NLP algorithms to tune the pipeline.",
    project: "Smart Banking Assistant — AI Chatbot",
    href: "https://github.com/MaheraKeshan/Smart-Banking-Assistant-AI-Chatbot",
  },
  {
    name: "Team Collaboration",
    initials: "UM",
    quote:
      "Built the Lecturer Module of UniManage alongside 3 teammates in an agile workflow, delivering 11 lecturer-facing features from course allocation to grading and messaging.",
    project: "UniManage — Course Management System",
    href: "https://github.com/MaheraKeshan/UniManage-Course-Management-System",
  },
  {
    name: "Stakeholder Communication",
    initials: "RS",
    quote:
      "Ran requirements surveys with Sri Lankan manufacturing businesses and translated their real industrial workflows into product features for the marketplace.",
    project: "Re-Source — Final Year Project",
    href: "https://github.com/MaheraKeshan/Re-Source-AI-Powered-B2B-SaaS-Marketplace-Frontend-",
  },
  {
    name: "Highly Flexible",
    initials: "FS",
    quote:
      "Comfortable across the whole stack — React frontends, Node.js and Express APIs, MongoDB modelling, PayHere payment webhooks and Dockerized Redis infrastructure.",
    project: "The Fashion Store — E-commerce",
    href: "https://github.com/MaheraKeshan/the-fashion-store",
  },
];

export default function Strengths() {
  const [active, setActive] = useState(0);

  // Roving keyboard support for the tab deck: arrows / Home / End move, Enter / Space select.
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % COUNT
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + COUNT) % COUNT
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? COUNT - 1
              : e.key === "Enter" || e.key === " "
                ? i
                : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`tm-tab-${next}`)?.focus();
  };

  return (
    <section
      id="strengths"
      className="tm-section scroll-mt-28 relative z-10"
      aria-label="Strengths"
    >
      {" "}
      <div className="portfolio-container">
        {" "}
        <div className="portfolio-section-heading">
          {" "}
          <span className="portfolio-eyebrow">How I Work</span>{" "}
          <h2 className="portfolio-section-title">
            {" "}
            What I bring to every team{" "}
          </h2>
        </div>
        <div className="">
          <div
            role="tablist"
            aria-label="Strengths"
            className="tm-deck"
            style={{ "--tm-count": "5" } as React.CSSProperties}
          >
            {strengths.map((s, i) => (
              <div
                key={s.name + i}
                role="tab"
                id={`tm-tab-${i}`}
                aria-selected={active === i}
                aria-controls={`tm-panel-${i}`}
                tabIndex={active === i ? 0 : -1}
                data-tone={String(i)}
                className={active === i ? "tm-card is-active" : "tm-card"}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {" "}
                <div className="tm-pill" aria-hidden="true">
                  {" "}
                  <span className="tm-pill-label-wrap">
                    <span className="tm-pill-name">{s.name}</span>
                  </span>
                  <span
                    className="tm-pill-meta-mobile"
                    dir="ltr"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="tm-pill-avatar">
                    <span className="tm-avatar-fallback" aria-hidden="true">
                      {s.initials}
                    </span>
                  </span>{" "}
                </div>{" "}
                <div
                  id={`tm-panel-${i}`}
                  role="tabpanel"
                  aria-labelledby={`tm-tab-${i}`}
                  aria-hidden={active !== i}
                  className="tm-card-accordion"
                >
                  {" "}
                  <div className="tm-card-accordion-inner">
                    {" "}
                    <div className="tm-card-expanded">
                      {" "}
                      <div className="tm-card-top">
                        {" "}
                        <svg
                          width="30"
                          height="24"
                          viewBox="0 0 30 24"
                          fill="none"
                          aria-hidden="true"
                          className="tm-quote-mark"
                        >
                          {" "}
                          <path
                            d="M12.6 0H5.4C2.42 0 0 2.42 0 5.4V12.6C0 14.59 1.61 16.2 3.6 16.2H7.2V17.4C7.2 19.39 5.59 21 3.6 21H2.4C1.57 21 0.9 21.67 0.9 22.5C0.9 23.33 1.57 24 2.4 24H3.6C7.24 24 10.2 21.04 10.2 17.4V5.4C10.2 2.42 12.6 0 12.6 0ZM29.4 0H22.2C19.22 0 16.8 2.42 16.8 5.4V12.6C16.8 14.59 18.41 16.2 20.4 16.2H24V17.4C24 19.39 22.39 21 20.4 21H19.2C18.37 21 17.7 21.67 17.7 22.5C17.7 23.33 18.37 24 19.2 24H20.4C24.04 24 27 21.04 27 17.4V5.4C27 2.42 29.4 0 29.4 0Z"
                            fill="currentColor"
                          ></path>
                        </svg>
                        <span className="tm-card-counter" dir="ltr">
                          {String(i + 1).padStart(2, "0")} / 05
                        </span>{" "}
                      </div>{" "}
                      <div className="tm-quote-scroll">
                        {" "}
                        <blockquote
                          className={`tm-card-quote ${s.quote.length > 200 ? "is-long" : "is-short"}`}
                        >
                          {" "}
                          {s.quote}{" "}
                        </blockquote>{" "}
                      </div>{" "}
                      <div className="tm-card-bottom">
                        {" "}
                        <div
                          className="tm-card-divider"
                          style={{ transformOrigin: "0% 50%", transform: "none" }}
                        ></div>{" "}
                        <div className="tm-card-footer">
                          {" "}
                          <div className="tm-card-author">
                            {" "}
                            <span className="tm-card-avatar">
                              <span
                                className="tm-avatar-fallback"
                                aria-hidden="true"
                              >
                                {s.initials}
                              </span>
                            </span>{" "}
                            <div className="tm-card-author-meta">
                              {" "}
                              <span className="tm-card-author-name">
                                {s.project}
                              </span>
                              <span className="tm-card-author-role">
                                <span>Proven in</span>
                                <span aria-hidden="true"> · </span>
                                <a
                                  tabIndex={0}
                                  className="tm-card-project-link"
                                  href={s.href}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <span>View project</span>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="12"
                                    height="12"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-arrow-up-right tm-card-project-icon"
                                    aria-hidden="true"
                                  >
                                    {" "}
                                    <path d="M7 7h10v10"></path>{" "}
                                    <path d="M7 17 17 7"></path>
                                  </svg>
                                </a>
                              </span>{" "}
                            </div>{" "}
                          </div>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
