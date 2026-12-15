"use client";

import { useState } from "react";

export default function Skills() {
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
        <div className="">
          {" "}
          <div className="portfolio-section-heading">
            {" "}
            <span className="portfolio-eyebrow">Tech Arsenal</span>{" "}
            <h2 className="portfolio-section-title">Skills</h2>{" "}
            <p className="portfolio-section-description">
              {" "}
              Select any folder to fan out the frameworks, languages, and tools
              behind my builds.{" "}
            </p>{" "}
          </div>{" "}
        </div>{" "}
        <div className="sfolder-stage">
          {" "}
          <div
            className={slotClass(0)}
            style={{ "--folder-accent": "var(--primary)" }}
          >
            {" "}
            <div className="sfolder-unit">
              {" "}
              <div className="sfolder-box">
                {" "}
                <div className="sfolder-aura" aria-hidden="true"></div>{" "}
                <div className="sfolder-peek" aria-hidden="true">
                  {" "}
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "15%",
                      "--peek-bottom": "80%",
                      "--peek-rot": "-15deg",
                      "--peek-scale": "0.92",
                      "--peek-idx": "0",
                      zIndex: "1",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original-wordmark.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "28%",
                      "--peek-bottom": "85%",
                      "--peek-rot": "-9deg",
                      "--peek-scale": "0.97",
                      "--peek-idx": "1",
                      zIndex: "2",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo stack-item-logo--dark-invert"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/expo/expo-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "41%",
                      "--peek-bottom": "87%",
                      "--peek-rot": "-3deg",
                      "--peek-scale": "1.02",
                      "--peek-idx": "2",
                      zIndex: "3",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "54%",
                      "--peek-bottom": "84%",
                      "--peek-rot": "4deg",
                      "--peek-scale": "1.04",
                      "--peek-idx": "3",
                      zIndex: "4",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "69%",
                      "--peek-bottom": "71%",
                      "--peek-rot": "10deg",
                      "--peek-scale": "0.98",
                      "--peek-idx": "4",
                      zIndex: "3",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "83%",
                      "--peek-bottom": "58%",
                      "--peek-rot": "16deg",
                      "--peek-scale": "0.93",
                      "--peek-idx": "5",
                      zIndex: "2",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
                    />
                  </span>{" "}
                </div>{" "}
                <div
                  id="_R_tlf6ivb_-frontend"
                  className="sfolder-cloud"
                  aria-hidden="false"
                  role="region"
                  aria-label="Frontend"
                >
                  {" "}
                  <div className="sfolder-cloud-row">
                    {" "}
                    <span
                      className="sfolder-pill"
                      title="Zustand"
                      style={{
                        "--pill-rot": "-2.7deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "6",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/zustand/zustand-original.svg"
                      />
                      <span className="sfolder-pill-name">Zustand</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Electron Forge"
                      style={{
                        "--pill-rot": "1.5deg",
                        "--pill-arch": "0px",
                        "--pill-idx": "7",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo stack-item-logo--dark-invert"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/electron/electron-original.svg"
                      />
                      <span className="sfolder-pill-name">Electron Forge</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Figma"
                      style={{
                        "--pill-rot": "5.7deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "8",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg"
                      />
                      <span className="sfolder-pill-name">Figma</span>
                    </span>{" "}
                  </div>{" "}
                  <div className="sfolder-cloud-row">
                    {" "}
                    <span
                      className="sfolder-pill"
                      title="HTML"
                      style={{
                        "--pill-rot": "-5.6deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "3",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"
                      />
                      <span className="sfolder-pill-name">HTML</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="CSS"
                      style={{
                        "--pill-rot": "-1.4deg",
                        "--pill-arch": "0px",
                        "--pill-idx": "4",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"
                      />
                      <span className="sfolder-pill-name">CSS</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="EJS"
                      style={{
                        "--pill-rot": "2.8deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "5",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
                      />
                      <span className="sfolder-pill-name">EJS</span>
                    </span>{" "}
                  </div>{" "}
                  <div className="sfolder-cloud-row">
                    {" "}
                    <span
                      className="sfolder-pill"
                      title="React Native"
                      style={{
                        "--pill-rot": "-4.2deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "0",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original-wordmark.svg"
                      />
                      <span className="sfolder-pill-name">React Native</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Expo JS"
                      style={{
                        "--pill-rot": "0deg",
                        "--pill-arch": "0px",
                        "--pill-idx": "1",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo stack-item-logo--dark-invert"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/expo/expo-original.svg"
                      />
                      <span className="sfolder-pill-name">Expo JS</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Bootstrap"
                      style={{
                        "--pill-rot": "4.2deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "2",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg"
                      />
                      <span className="sfolder-pill-name">Bootstrap</span>
                    </span>{" "}
                  </div>{" "}
                </div>{" "}
                <button
                  type="button"
                  className="sfolder-pocket"
                  aria-expanded={open === 0}
                  onClick={() => setOpen(open === 0 ? null : 0)}
                  aria-controls="_R_tlf6ivb_-frontend"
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
                          <rect
                            width="20"
                            height="14"
                            x="2"
                            y="3"
                            rx="2"
                          ></rect>{" "}
                          <line x1="8" x2="16" y1="21" y2="21"></line>{" "}
                          <line x1="12" x2="12" y1="17" y2="21"></line>
                        </svg>
                      </span>
                      <span className="sfolder-tab-title">Frontend</span>
                    </span>
                    <span className="sfolder-body">
                      <span className="sfolder-desc">
                        Interfaces, cross-platform mobile apps, desktop shells &
                        design.
                      </span>
                      <span className="sfolder-meta">
                        <span className="sfolder-count">01 · 09 items</span>
                        <span className="sfolder-action">
                          <span>Close</span>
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
          </div>{" "}
          <div
            className={slotClass(1)}
            style={{ "--folder-accent": "var(--secondary)" }}
          >
            {" "}
            <div className="sfolder-unit">
              {" "}
              <div className="sfolder-box">
                {" "}
                <div className="sfolder-aura" aria-hidden="true"></div>{" "}
                <div className="sfolder-peek" aria-hidden="true">
                  {" "}
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "15%",
                      "--peek-bottom": "80%",
                      "--peek-rot": "-15deg",
                      "--peek-scale": "0.92",
                      "--peek-idx": "0",
                      zIndex: "1",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "28%",
                      "--peek-bottom": "85%",
                      "--peek-rot": "-9deg",
                      "--peek-scale": "0.97",
                      "--peek-idx": "1",
                      zIndex: "2",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bun/bun-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "41%",
                      "--peek-bottom": "87%",
                      "--peek-rot": "-3deg",
                      "--peek-scale": "1.02",
                      "--peek-idx": "2",
                      zIndex: "3",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo stack-item-logo--dark-invert"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "54%",
                      "--peek-bottom": "84%",
                      "--peek-rot": "4deg",
                      "--peek-scale": "1.04",
                      "--peek-idx": "3",
                      zIndex: "4",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "69%",
                      "--peek-bottom": "71%",
                      "--peek-rot": "10deg",
                      "--peek-scale": "0.98",
                      "--peek-idx": "4",
                      zIndex: "3",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "83%",
                      "--peek-bottom": "58%",
                      "--peek-rot": "16deg",
                      "--peek-scale": "0.93",
                      "--peek-idx": "5",
                      zIndex: "2",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
                    />
                  </span>{" "}
                </div>{" "}
                <div
                  id="_R_tlf6ivb_-backend"
                  className="sfolder-cloud"
                  aria-hidden="true"
                  role="region"
                  aria-label="Backend"
                >
                  {" "}
                  <div className="sfolder-cloud-row">
                    {" "}
                    <span
                      className="sfolder-pill"
                      title="TypeScript"
                      style={{
                        "--pill-rot": "-2.7deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "6",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
                      />
                      <span className="sfolder-pill-name">TypeScript</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Discord.js"
                      style={{
                        "--pill-rot": "1.5deg",
                        "--pill-arch": "0px",
                        "--pill-idx": "7",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/discordjs/discordjs-original.svg"
                      />
                      <span className="sfolder-pill-name">Discord.js</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Python"
                      style={{
                        "--pill-rot": "5.7deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "8",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
                      />
                      <span className="sfolder-pill-name">Python</span>
                    </span>{" "}
                  </div>{" "}
                  <div className="sfolder-cloud-row">
                    {" "}
                    <span
                      className="sfolder-pill"
                      title="MongoDB"
                      style={{
                        "--pill-rot": "-5.6deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "3",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
                      />
                      <span className="sfolder-pill-name">MongoDB</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="NeDB"
                      style={{
                        "--pill-rot": "-1.4deg",
                        "--pill-arch": "0px",
                        "--pill-idx": "4",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
                      />
                      <span className="sfolder-pill-name">NeDB</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="JavaScript"
                      style={{
                        "--pill-rot": "2.8deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "5",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
                      />
                      <span className="sfolder-pill-name">JavaScript</span>
                    </span>{" "}
                  </div>{" "}
                  <div className="sfolder-cloud-row">
                    {" "}
                    <span
                      className="sfolder-pill"
                      title="Node.js"
                      style={{
                        "--pill-rot": "-4.2deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "0",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
                      />
                      <span className="sfolder-pill-name">Node.js</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Bun"
                      style={{
                        "--pill-rot": "0deg",
                        "--pill-arch": "0px",
                        "--pill-idx": "1",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bun/bun-original.svg"
                      />
                      <span className="sfolder-pill-name">Bun</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Express"
                      style={{
                        "--pill-rot": "4.2deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "2",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo stack-item-logo--dark-invert"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg"
                      />
                      <span className="sfolder-pill-name">Express</span>
                    </span>{" "}
                  </div>{" "}
                </div>{" "}
                <button
                  type="button"
                  className="sfolder-pocket"
                  aria-expanded={open === 1}
                  onClick={() => setOpen(open === 1 ? null : 1)}
                  aria-controls="_R_tlf6ivb_-backend"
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
                          <rect
                            width="20"
                            height="8"
                            x="2"
                            y="2"
                            rx="2"
                            ry="2"
                          ></rect>{" "}
                          <rect
                            width="20"
                            height="8"
                            x="2"
                            y="14"
                            rx="2"
                            ry="2"
                          ></rect>{" "}
                          <line x1="6" x2="6.01" y1="6" y2="6"></line>{" "}
                          <line x1="6" x2="6.01" y1="18" y2="18"></line>
                        </svg>
                      </span>
                      <span className="sfolder-tab-title">Backend</span>
                    </span>
                    <span className="sfolder-body">
                      <span className="sfolder-desc">
                        APIs, JavaScript/Python runtimes, databases &
                        automation.
                      </span>
                      <span className="sfolder-meta">
                        <span className="sfolder-count">02 · 09 items</span>
                        <span className="sfolder-action">
                          <span>Open</span>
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
          </div>{" "}
          <div
            className={slotClass(2)}
            style={{ "--folder-accent": "var(--warning)" }}
          >
            {" "}
            <div className="sfolder-unit">
              {" "}
              <div className="sfolder-box">
                {" "}
                <div className="sfolder-aura" aria-hidden="true"></div>{" "}
                <div className="sfolder-peek" aria-hidden="true">
                  {" "}
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "15%",
                      "--peek-bottom": "80%",
                      "--peek-rot": "-15deg",
                      "--peek-scale": "0.92",
                      "--peek-idx": "0",
                      zIndex: "1",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "28%",
                      "--peek-bottom": "85%",
                      "--peek-rot": "-9deg",
                      "--peek-scale": "0.97",
                      "--peek-idx": "1",
                      zIndex: "2",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/railway/railway-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "41%",
                      "--peek-bottom": "87%",
                      "--peek-rot": "-3deg",
                      "--peek-scale": "1.02",
                      "--peek-idx": "2",
                      zIndex: "3",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo stack-item-logo--dark-invert"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "54%",
                      "--peek-bottom": "84%",
                      "--peek-rot": "4deg",
                      "--peek-scale": "1.04",
                      "--peek-idx": "3",
                      zIndex: "4",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "69%",
                      "--peek-bottom": "71%",
                      "--peek-rot": "10deg",
                      "--peek-scale": "0.98",
                      "--peek-idx": "4",
                      zIndex: "3",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg"
                    />
                  </span>
                  <span
                    className="sfolder-peek-tile"
                    style={{
                      "--peek-start": "83%",
                      "--peek-bottom": "58%",
                      "--peek-rot": "16deg",
                      "--peek-scale": "0.93",
                      "--peek-idx": "5",
                      zIndex: "2",
                    }}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width="26"
                      height="26"
                      decoding="async"
                      data-nimg="1"
                      className="stack-item-logo sfolder-peek-logo"
                      style={{ color: "transparent" }}
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg"
                    />
                  </span>{" "}
                </div>{" "}
                <div
                  id="_R_tlf6ivb_-tools"
                  className="sfolder-cloud"
                  aria-hidden="true"
                  role="region"
                  aria-label="Tools & DevOps"
                >
                  {" "}
                  <div className="sfolder-cloud-row">
                    {" "}
                    <span
                      className="sfolder-pill"
                      title="Postman"
                      style={{
                        "--pill-rot": "-0.6deg",
                        "--pill-arch": "2.3px",
                        "--pill-idx": "6",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg"
                      />
                      <span className="sfolder-pill-name">Postman</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Java"
                      style={{
                        "--pill-rot": "3.6deg",
                        "--pill-arch": "2.3px",
                        "--pill-idx": "7",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"
                      />
                      <span className="sfolder-pill-name">Java</span>
                    </span>{" "}
                  </div>{" "}
                  <div className="sfolder-cloud-row">
                    {" "}
                    <span
                      className="sfolder-pill"
                      title="Linux"
                      style={{
                        "--pill-rot": "-5.6deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "3",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg"
                      />
                      <span className="sfolder-pill-name">Linux</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Windows"
                      style={{
                        "--pill-rot": "-1.4deg",
                        "--pill-arch": "0px",
                        "--pill-idx": "4",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg"
                      />
                      <span className="sfolder-pill-name">Windows</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Visual Studio Code"
                      style={{
                        "--pill-rot": "2.8deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "5",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg"
                      />
                      <span className="sfolder-pill-name">VS Code</span>
                    </span>{" "}
                  </div>{" "}
                  <div className="sfolder-cloud-row">
                    {" "}
                    <span
                      className="sfolder-pill"
                      title="Git"
                      style={{
                        "--pill-rot": "-4.2deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "0",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg"
                      />
                      <span className="sfolder-pill-name">Git</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Railway"
                      style={{
                        "--pill-rot": "0deg",
                        "--pill-arch": "0px",
                        "--pill-idx": "1",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/railway/railway-original.svg"
                      />
                      <span className="sfolder-pill-name">Railway</span>
                    </span>
                    <span
                      className="sfolder-pill"
                      title="Vercel"
                      style={{
                        "--pill-rot": "4.2deg",
                        "--pill-arch": "4.5px",
                        "--pill-idx": "2",
                      }}
                    >
                      <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width="18"
                        height="18"
                        decoding="async"
                        data-nimg="1"
                        className="stack-item-logo sfolder-pill-logo stack-item-logo--dark-invert"
                        style={{ color: "transparent" }}
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg"
                      />
                      <span className="sfolder-pill-name">Vercel</span>
                    </span>{" "}
                  </div>{" "}
                </div>{" "}
                <button
                  type="button"
                  className="sfolder-pocket"
                  aria-expanded={open === 2}
                  onClick={() => setOpen(open === 2 ? null : 2)}
                  aria-controls="_R_tlf6ivb_-tools"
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
                          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path>
                        </svg>
                      </span>
                      <span className="sfolder-tab-title">Tools & DevOps</span>
                    </span>
                    <span className="sfolder-body">
                      <span className="sfolder-desc">
                        Version control, cloud hosting, environments & API
                        testing.
                      </span>
                      <span className="sfolder-meta">
                        <span className="sfolder-count">03 · 08 items</span>
                        <span className="sfolder-action">
                          <span>Open</span>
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
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
