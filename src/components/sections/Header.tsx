"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { localeNames, locales, type Dict, type Locale } from "@/data/i18n";

type Theme = "light" | "dark";

export default function Header({
  dict,
  locale,
  onCv = false,
}: {
  dict: Dict;
  locale: Locale;
  onCv?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const section = (id: string) => (onCv ? `/${locale}#${id}` : `#${id}`);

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
              aria-label="Mahera Keshan"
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
                  <rect width="64" height="64" rx="14" fill="#101113"></rect>{" "}
                  <g
                    stroke="#ff5c1a"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  >
                    <path d="M11 46 V22 L20 35 L29 22 V46"></path>
                    <path d="M38 22 V46 M38 34 L48 22 M38 34 L48 46"></path>
                  </g>{" "}
                  <circle cx="55.5" cy="13" r="3.5" fill="#f4f1eb"></circle>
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
                  aria-label={`${dict.nav.chooseLanguage}: ${localeNames[locale]}`}
                  title={dict.nav.chooseLanguage}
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
                    {locale.toUpperCase()}
                  </span>
                  <span className="fom-quick-lang-name" dir="ltr">
                    {localeNames[locale]}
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
                aria-label={open ? dict.nav.closeMenu : dict.nav.menu}
                onClick={() => setOpen((v) => !v)}
              >
                {" "}
                <span className="fom-toggler-label" aria-hidden="true">
                  {dict.nav.menu}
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
          aria-label={dict.nav.primaryNav}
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
                      {dict.nav.main}{" "}
                    </h2>
                    <ul className="fom-list">
                      {" "}
                      <li>
                        {" "}
                        <Link
                          aria-current="location"
                          className="fom-link fom-link-active"
                          href={`/${locale}`}
                        >
                          <span>{dict.nav.home}</span>
                        </Link>{" "}
                      </li>
                      <li>
                        {" "}
                        <a href={section("projects")} className="fom-link">
                          <span>{dict.nav.work}</span>
                        </a>{" "}
                      </li>
                      <li>
                        {" "}
                        <a href={section("services")} className="fom-link">
                          <span>{dict.nav.services}</span>
                        </a>{" "}
                      </li>
                      <li>
                        {" "}
                        <a href={section("about")} className="fom-link">
                          <span>{dict.nav.about}</span>
                        </a>{" "}
                      </li>
                      <li>
                        {" "}
                        <a href={section("skills")} className="fom-link">
                          <span>{dict.nav.skills}</span>
                        </a>{" "}
                      </li>
                      <li>
                        {" "}
                        <a href={section("contact")} className="fom-link">
                          <span>{dict.nav.contact}</span>
                        </a>{" "}
                      </li>
                    </ul>{" "}
                  </section>{" "}
                  <section
                    className="fom-group fom-secondary"
                    aria-labelledby="_R_15f6ivb_-secondary"
                  >
                    {" "}
                    <h2 id="_R_15f6ivb_-secondary" className="fom-group-title">
                      {" "}
                      {dict.nav.more}{" "}
                    </h2>
                    <ul className="fom-list">
                      {" "}
                      <li>
                        {" "}
                        <Link className="fom-link" href={`/${locale}/cv`}>
                          <span>{dict.nav.cv}</span>
                        </Link>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <a
                          href="mailto:mahera.keshan0@gmail.com"
                          aria-label={dict.nav.emailAria}
                          className="fom-link"
                        >
                          <span>{dict.nav.emailMe}</span>
                        </a>{" "}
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
                      {dict.nav.social}{" "}
                    </h2>{" "}
                    <ul className="fom-list">
                      {" "}
                      <li>
                        {" "}
                        <a
                          href="https://github.com/MaheraKeshan"
                          target="_blank"
                          rel="noreferrer"
                          className="fom-link"
                        >
                          <span>{dict.nav.github}</span>
                        </a>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <a
                          href="https://www.linkedin.com/in/mahera-keshan-4611a632b"
                          target="_blank"
                          rel="noreferrer"
                          className="fom-link"
                        >
                          <span>{dict.nav.linkedin}</span>
                        </a>{" "}
                      </li>{" "}
                      <li>
                        {" "}
                        <a
                          href="mailto:mahera.keshan0@gmail.com"
                          className="fom-link"
                        >
                          <span>{dict.nav.email}</span>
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
                      {dict.nav.preferences}{" "}
                    </h2>{" "}
                    <div
                      className="fom-prefs-stack"
                      aria-label={dict.nav.sitePreferences}
                    >
                      {" "}
                      <button
                        type="button"
                        aria-label={dict.nav.toggleTheme}
                        title={dict.nav.toggleTheme}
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
                        <span>
                          {theme === "dark" ? dict.nav.dark : dict.nav.light}
                        </span>{" "}
                      </button>{" "}
                      <div
                        className="fom-lang-grid"
                        role="group"
                        aria-label={dict.nav.chooseLanguage}
                      >
                        {" "}
                        {locales.map((loc) => (
                          <a
                            key={loc}
                            href={onCv ? `/${loc}/cv` : `/${loc}`}
                            aria-current={loc === locale ? "true" : undefined}
                            aria-label={localeNames[loc]}
                            title={localeNames[loc]}
                            className={`fom-lang-card${loc === locale ? " is-active" : ""}`}
                          >
                            {" "}
                            <span
                              className="fom-lang-card-top"
                              aria-hidden="true"
                            >
                              <span className="fom-lang-card-code">
                                {loc.toUpperCase()}
                              </span>
                              {loc === locale ? (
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
                              ) : null}
                            </span>
                            <span className="fom-lang-card-name" dir="ltr">
                              {localeNames[loc]}
                            </span>
                          </a>
                        ))}{" "}
                      </div>{" "}
                    </div>{" "}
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
