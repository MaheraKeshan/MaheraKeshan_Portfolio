"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE, Reveal, Stagger } from "@/components/anim";
import type { Dict } from "@/data/i18n";

const COUNT = 5;

// Visuals kept in code; text comes from the dictionary (same order).
const strengthMeta = [
  {
    initials: "RS",
    href: "https://github.com/MaheraKeshan/Re-Source-AI-Powered-B2B-SaaS-Marketplace-Frontend-",
  },
  {
    initials: "SB",
    href: "https://github.com/MaheraKeshan/Smart-Banking-Assistant-AI-Chatbot",
  },
  {
    initials: "UM",
    href: "https://github.com/MaheraKeshan/UniManage-Course-Management-System",
  },
  {
    initials: "RS",
    href: "https://github.com/MaheraKeshan/Re-Source-AI-Powered-B2B-SaaS-Marketplace-Frontend-",
  },
  {
    initials: "FS",
    href: "https://github.com/MaheraKeshan/the-fashion-store",
  },
];

export default function Strengths({ dict }: { dict: Dict }) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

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
      aria-label={dict.strengths.ariaLabel}
    >
      {" "}
      <div className="portfolio-container">
        {" "}
        <Stagger>
          <Reveal>
            <div className="portfolio-section-heading">
              {" "}
              <span className="portfolio-eyebrow">
                {dict.strengths.eyebrow}
              </span>{" "}
              <h2 className="portfolio-section-title">
                {" "}
                {dict.strengths.title}{" "}
              </h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="">
          <div
            role="tablist"
            aria-label={dict.strengths.ariaLabel}
            className="tm-deck"
            style={{ "--tm-count": "5" } as React.CSSProperties}
          >
            {dict.strengths.items.map((s, i) => (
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
                      {strengthMeta[i].initials}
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
                        <motion.div
                          className="tm-card-divider"
                          initial={false}
                          animate={{ scaleX: active === i ? 1 : 0 }}
                          transition={
                            reduced
                              ? { duration: 0.01 }
                              : {
                                  duration: active === i ? 0.46 : 0.15,
                                  delay: active === i ? 0.08 : 0,
                                  ease: EASE,
                                }
                          }
                          style={{ transformOrigin: "0% 50%" }}
                        ></motion.div>{" "}
                        <div className="tm-card-footer">
                          {" "}
                          <div className="tm-card-author">
                            {" "}
                            <span className="tm-card-avatar">
                              <span
                                className="tm-avatar-fallback"
                                aria-hidden="true"
                              >
                                {strengthMeta[i].initials}
                              </span>
                            </span>{" "}
                            <div className="tm-card-author-meta">
                              {" "}
                              <span className="tm-card-author-name">
                                {s.project}
                              </span>
                              <span className="tm-card-author-role">
                                <span>{dict.strengths.provenIn}</span>
                                <span aria-hidden="true"> · </span>
                                <a
                                  tabIndex={0}
                                  className="tm-card-project-link"
                                  href={strengthMeta[i].href}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <span>{dict.strengths.viewProject}</span>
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
          </Reveal>
        </Stagger>
      </div>
    </section>
  );
}
