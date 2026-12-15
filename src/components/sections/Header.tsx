"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light",
    );
  }, []);

  // Close on Escape and lock page scroll while the menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  }, [theme]);

  return (
    <header
      className={`fom-component print:hidden${open ? " fom-nav-open" : ""}`}
    >
      {" "}
      <div className="fom-boundary">
        {" "}
        <nav className="fom-topbar" aria-label="Primary navigation">
          {" "}
          <div className="fom-topbar-inner">
            {" "}
            <Link
              className="fom-logo-link"
              aria-label="Abdalla Ahmed"
              href="/en"
            >
              <span className="fom-logo-mark" aria-hidden="true">
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  focusable="false"
                >
                  {" "}
                  <rect width="64" height="64" fill="#101113"></rect>{" "}
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M32 13 L10 53 L54 53 Z M32 36 L25 47 L39 47 Z"
                    fill="#ff7340"
                  ></path>{" "}
                  <circle cx="48" cy="16" r="4.5" fill="#f4f1eb"></circle>
                </svg>
              </span>
            </Link>{" "}
            <div className="fom-topbar-actions">
              {" "}
              <div className="fom-quick-lang">
                {" "}
                <button
                  type="button"
                  aria-expanded="false"
                  aria-haspopup="menu"
                  aria-controls="_R_15f6ivb_-lang-menu"
                  aria-label="Choose language: English"
                  title="Choose language"
                  className="fom-quick-lang-btn"
                >
                  {" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-globe fom-quick-lang-globe"
                    aria-hidden="true"
                  >
                    {" "}
                    <circle cx="12" cy="12" r="10"></circle>{" "}
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>{" "}
                    <path d="M2 12h20"></path>
                  </svg>
                  <span className="fom-quick-lang-short" aria-hidden="true">
                    EN
                  </span>
                  <span className="fom-quick-lang-name" dir="ltr">
                    English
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
                    className="lucide lucide-chevron-down fom-quick-lang-caret"
                    aria-hidden="true"
                  >
                    {" "}
                    <path d="m6 9 6 6 6-6"></path>{" "}
                  </svg>{" "}
                </button>{" "}
              </div>{" "}
              <button
                type="button"
                className="fom-toggler"
                aria-expanded={open}
                aria-controls="_R_15f6ivb_"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
              >
                {" "}
                <span className="fom-toggler-label" aria-hidden="true">
                  Menu
                </span>
                <span className="fom-toggler-icon" aria-hidden="true">
                  <span className="fom-toggler-bar"></span>
                  <span className="fom-toggler-bar"></span>
                </span>{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
        </nav>{" "}
        <div
          id="_R_15f6ivb_"
          role="dialog"
          aria-modal="true"
          aria-label="Primary navigation"
          aria-hidden={!open}
          className="fom-content"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {" "}
          <div
            className="fom-background fom-background-1"
            aria-hidden="true"
          ></div>{" "}
          <div
            className="fom-background fom-background-2"
            aria-hidden="true"
          ></div>{" "}
          <div
            className="fom-background fom-background-3"
            aria-hidden="true"
          ></div>{" "}
          <div
            className="fom-background fom-background-4"
            aria-hidden="true"
          ></div>{" "}
          <div className="fom-panel-reveal">
            {" "}
            <div className="fom-panel">
              {" "}
              <div className="fom-menu">
                {" "}
                <div className="fom-layout">
                  {" "}
                  <section
                    className="fom-group fom-primary"
                    aria-labelledby="_R_15f6ivb_-primary"
                  >
                    {" "}
                    <h2 id="_R_15f6ivb_-primary" className="fom-group-title">
                      {" "}
                      Main{" "}
                    </h2>{" "}
                    <ul className="fom-list">
                      {" "}
                      <li>
                        {" "}
                        <Link
                          aria-current="location"
                          className="fom-link fom-link-active"
                          href="/en"
                        >
                          <span>Home</span>
                        </Link>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <a href="#projects" className="fom-link">
                          <span>Work</span>
                        </a>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <a href="#services" className="fom-link">
                          <span>Services</span>
                        </a>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <a href="#about" className="fom-link">
                          <span>About</span>
                        </a>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <Link className="fom-link" href="/en/blog">
                          <span>Blog</span>
                        </Link>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <a href="#contact" className="fom-link">
                          <span>Contact Me</span>
                        </a>{" "}
                      </li>{" "}
                    </ul>{" "}
                  </section>{" "}
                  <section
                    className="fom-group fom-secondary"
                    aria-labelledby="_R_15f6ivb_-secondary"
                  >
                    {" "}
                    <h2 id="_R_15f6ivb_-secondary" className="fom-group-title">
                      {" "}
                      More{" "}
                    </h2>{" "}
                    <ul className="fom-list">
                      {" "}
                      <li>
                        {" "}
                        <Link className="fom-link" href="/en/projects">
                          <span>All work</span>
                        </Link>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <Link className="fom-link" href="/en/models">
                          <span>AI Models</span>
                        </Link>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <Link className="fom-link" href="/en/certificates">
                          <span>Certificates</span>
                        </Link>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <Link className="fom-link" href="/en/archive">
                          <span>Archive</span>
                        </Link>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <Link className="fom-link" href="/en/cv">
                          <span>CV / Resume</span>
                        </Link>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <a
                          href="https://cal.com/abdullah-ahmed-ssjoni"
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Book a call with Abdalla"
                          className="fom-link"
                        >
                          <span>Book a call</span>
                        </a>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <Link className="fom-link" href="/en/report-issue">
                          <span>Report issue</span>
                        </Link>{" "}
                      </li>{" "}
                    </ul>{" "}
                  </section>{" "}
                  <section
                    className="fom-group fom-social"
                    aria-labelledby="_R_15f6ivb_-social"
                  >
                    {" "}
                    <h2 id="_R_15f6ivb_-social" className="fom-group-title">
                      {" "}
                      Social{" "}
                    </h2>{" "}
                    <ul className="fom-list">
                      {" "}
                      <li>
                        {" "}
                        <a
                          href="https://github.com/abdalla-3077"
                          target="_blank"
                          rel="noreferrer"
                          className="fom-link"
                        >
                          <span>GitHub</span>
                        </a>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <a
                          href="https://www.linkedin.com/in/abdalla-ahmed-int/"
                          target="_blank"
                          rel="noreferrer"
                          className="fom-link"
                        >
                          <span>LinkedIn</span>
                        </a>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <a
                          href="https://api.whatsapp.com/send?phone=2001024131345"
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Contact Abdalla on WhatsApp"
                          className="fom-link"
                        >
                          <span>WhatsApp</span>
                        </a>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <a
                          href="mailto:info@abdallaahmed.icu"
                          className="fom-link"
                        >
                          <span>Email</span>
                        </a>{" "}
                      </li>{" "}
                    </ul>{" "}
                  </section>{" "}
                  <section
                    className="fom-group fom-preferences"
                    aria-labelledby="_R_15f6ivb_-prefs"
                  >
                    {" "}
                    <h2 id="_R_15f6ivb_-prefs" className="fom-group-title">
                      {" "}
                      Preferences{" "}
                    </h2>{" "}
                    <div
                      className="fom-prefs-stack"
                      aria-label="Site preferences"
                    >
                      {" "}
                      <button
                        type="button"
                        aria-label="Toggle color theme"
                        title="Toggle color theme"
                        className="fom-pref-btn"
                        onClick={toggleTheme}
                      >
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-sun"
                          aria-hidden="true"
                        >
                          {" "}
                          <circle cx="12" cy="12" r="4"></circle>{" "}
                          <path d="M12 2v2"></path> <path d="M12 20v2"></path>{" "}
                          <path d="m4.93 4.93 1.41 1.41"></path>{" "}
                          <path d="m17.66 17.66 1.41 1.41"></path>{" "}
                          <path d="M2 12h2"></path> <path d="M20 12h2"></path>{" "}
                          <path d="m6.34 17.66-1.41 1.41"></path>{" "}
                          <path d="m19.07 4.93-1.41 1.41"></path>
                        </svg>
                        <span>{theme === "dark" ? "Dark" : "Light"}</span>{" "}
                      </button>{" "}
                      <div
                        className="fom-lang-grid"
                        role="group"
                        aria-label="Choose language"
                      >
                        {" "}
                        <button
                          type="button"
                          aria-current="true"
                          aria-label="English"
                          title="English"
                          className="fom-lang-card is-active"
                        >
                          {" "}
                          <span
                            className="fom-lang-card-top"
                            aria-hidden="true"
                          >
                            <span className="fom-lang-card-code">EN</span>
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
                              className="lucide lucide-check fom-lang-card-check"
                              aria-hidden="true"
                            >
                              {" "}
                              <path d="M20 6 9 17l-5-5"></path>
                            </svg>
                          </span>
                          <span className="fom-lang-card-name" dir="ltr">
                            English
                          </span>
                        </button>
                        <button
                          type="button"
                          aria-label="العربية"
                          title="العربية"
                          className="fom-lang-card"
                        >
                          {" "}
                          <span
                            className="fom-lang-card-top"
                            aria-hidden="true"
                          >
                            <span className="fom-lang-card-code">AR</span>
                            <span className="fom-lang-card-dir">RTL</span>
                          </span>
                          <span className="fom-lang-card-name" dir="rtl">
                            العربية
                          </span>
                        </button>
                        <button
                          type="button"
                          aria-label="हिंदी"
                          title="हिंदी"
                          className="fom-lang-card"
                        >
                          {" "}
                          <span
                            className="fom-lang-card-top"
                            aria-hidden="true"
                          >
                            <span className="fom-lang-card-code">HI</span>
                          </span>
                          <span className="fom-lang-card-name" dir="ltr">
                            हिंदी
                          </span>
                        </button>
                        <button
                          type="button"
                          aria-label="Français"
                          title="Français"
                          className="fom-lang-card"
                        >
                          {" "}
                          <span
                            className="fom-lang-card-top"
                            aria-hidden="true"
                          >
                            <span className="fom-lang-card-code">FR</span>
                          </span>
                          <span className="fom-lang-card-name" dir="ltr">
                            Français
                          </span>{" "}
                        </button>{" "}
                      </div>{" "}
                    </div>{" "}
                  </section>{" "}
                  <section
                    className="fom-group fom-legal"
                    aria-labelledby="_R_15f6ivb_-legal"
                  >
                    {" "}
                    <h2 id="_R_15f6ivb_-legal" className="fom-group-title">
                      {" "}
                      Legal{" "}
                    </h2>{" "}
                    <ul className="fom-list">
                      {" "}
                      <li>
                        {" "}
                        <Link className="fom-link" href="/en/privacy">
                          <span>Privacy Policy</span>
                        </Link>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <Link className="fom-link" href="/en/cookie-policy">
                          <span>Cookie Policy</span>
                        </Link>{" "}
                      </li>{" "}
                    </ul>{" "}
                  </section>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </header>
  );
}
