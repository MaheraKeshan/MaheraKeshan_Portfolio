import Link from "next/link";
import FooterStickers from "@/components/ui/FooterStickers";
import { site } from "@/data/site";
import type { Dict, Locale } from "@/data/i18n";

export default function Footer({
  dict,
  locale,
}: {
  dict: Dict;
  locale: Locale;
}) {
  const t = dict.footer;
  return (
    <footer
      id="contact"
      className="nudge-footer scroll-mt-24 mt-16 md:mt-24 pt-14 md:pt-20 pb-28 sm:pb-8"
    >
      {" "}
      <div className="nudge-footer-scallop" aria-hidden="true">
        {" "}
        <svg
          viewBox="0 0 1440 40"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          {" "}
          <path
            d="M0,40 L0,24 Q30,-4 60,24 Q90,-4 120,24 Q150,-4 180,24 Q210,-4 240,24 Q270,-4 300,24 Q330,-4 360,24 Q390,-4 420,24 Q450,-4 480,24 Q510,-4 540,24 Q570,-4 600,24 Q630,-4 660,24 Q690,-4 720,24 Q750,-4 780,24 Q810,-4 840,24 Q870,-4 900,24 Q930,-4 960,24 Q990,-4 1020,24 Q1050,-4 1080,24 Q1110,-4 1140,24 Q1170,-4 1200,24 Q1230,-4 1260,24 Q1290,-4 1320,24 Q1350,-4 1380,24 Q1410,-4 1440,24 L1440,40 Z"
            fill="var(--nf-bg)"
          ></path>{" "}
          <path
            d="M0,24 Q30,-4 60,24 Q90,-4 120,24 Q150,-4 180,24 Q210,-4 240,24 Q270,-4 300,24 Q330,-4 360,24 Q390,-4 420,24 Q450,-4 480,24 Q510,-4 540,24 Q570,-4 600,24 Q630,-4 660,24 Q690,-4 720,24 Q750,-4 780,24 Q810,-4 840,24 Q870,-4 900,24 Q930,-4 960,24 Q990,-4 1020,24 Q1050,-4 1080,24 Q1110,-4 1140,24 Q1170,-4 1200,24 Q1230,-4 1260,24 Q1290,-4 1320,24 Q1350,-4 1380,24 Q1410,-4 1440,24"
            fill="none"
            stroke="var(--border)"
            strokeWidth="1.5"
          ></path>{" "}
        </svg>{" "}
      </div>{" "}
      <div className="portfolio-container flex flex-col">
        {" "}
        <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-10 xl:gap-16">
          {" "}
          <nav
            aria-label={dict.nav.footerNav}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 lg:gap-14 flex-1 text-center sm:text-start"
          >
            {" "}
            <div className="flex flex-col items-center sm:items-start gap-2.5">
              {" "}
              <h3 className="nudge-footer-heading text-[1.4rem] md:text-[1.55rem]">
                {" "}
                {t.navigation}{" "}
              </h3>{" "}
              <ul className="flex flex-col gap-1.5 text-[0.95rem] font-medium text-foreground/80">
                {" "}
                <li>
                  {" "}
                  <a
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                    href="#projects"
                  >
                    {t.projects}
                  </a>{" "}
                </li>
                <li>
                  {" "}
                  <a
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                    href="#skills"
                  >
                    {t.skills}
                  </a>{" "}
                </li>
                <li>
                  {" "}
                  <a
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                    href="#github"
                  >
                    {t.githubActivity}
                  </a>{" "}
                </li>
                <li>
                  {" "}
                  <Link
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                    href={`/${locale}/cv`}
                  >
                    {t.cv}
                  </Link>{" "}
                </li>
              </ul>{" "}
            </div>{" "}
            <div className="flex flex-col items-center sm:items-start gap-2.5">
              {" "}
              <h3 className="nudge-footer-heading text-[1.4rem] md:text-[1.55rem]">
                {" "}
                {t.connect}{" "}
              </h3>{" "}
              <ul className="flex flex-col gap-1.5 text-[0.95rem] font-medium text-foreground/80">
                {" "}
                <li>
                  {" "}
                  <a
                    href={`https://github.com/${site.github}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    {dict.nav.github}
                  </a>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    {dict.nav.linkedin}
                  </a>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    {dict.nav.email}
                  </a>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <a
                    href={`tel:${site.phone.replace(/\s/g, "")}`}
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    {dict.nav.phone}
                  </a>{" "}
                </li>{" "}
              </ul>{" "}
            </div>{" "}
            <div className="flex flex-col items-center sm:items-start gap-2.5">
              {" "}
              <h3 className="nudge-footer-heading text-[1.4rem] md:text-[1.55rem]">
                {" "}
                {t.workspace}{" "}
              </h3>{" "}
              <ul className="flex flex-col gap-1.5 text-[0.95rem] font-medium text-foreground/80">
                {" "}
                <li>{t.location}</li>{" "}
                <li className="inline-flex items-center justify-center sm:justify-start gap-2 font-mono text-[0.84rem] text-secondary">
                  {" "}
                  <span
                    className="inline-block w-2 h-2 rounded-full bg-secondary shrink-0"
                    aria-hidden="true"
                  ></span>
                  <span className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                    <span>{t.openToWork}</span>
                  </span>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-1 text-primary hover:text-primary-strong hover:underline underline-offset-4 transition-colors font-semibold"
                  >
                    <span>{t.getInTouch}</span>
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
                      className="lucide lucide-arrow-up-right rtl:-scale-x-100"
                      aria-hidden="true"
                    >
                      {" "}
                      <path d="M7 7h10v10"></path> <path d="M7 17 17 7"></path>
                    </svg>
                  </a>{" "}
                </li>{" "}
              </ul>{" "}
            </div>{" "}
          </nav>{" "}
          <div className="w-full xl:w-[400px] shrink-0 flex flex-col items-center sm:items-start gap-2.5">
            {" "}
            <label
              htmlFor="footer-cli-input"
              className="text-[0.95rem] font-medium text-foreground text-center sm:text-start"
            >
              {t.cliLabel}
            </label>{" "}
            <form dir="ltr" className="w-full flex items-center gap-2">
              {" "}
              <div className="nudge-footer-input-wrap flex-1 min-w-0">
                {" "}
                <span
                  className="font-mono text-sm font-bold text-primary select-none shrink-0"
                  aria-hidden="true"
                >
                  $
                </span>
                <input
                  id="footer-cli-input"
                  type="text"
                  placeholder={t.cliPlaceholder}
                  autoComplete="off"
                  spellCheck="false"
                  className="nudge-footer-input"
                  defaultValue=""
                />{" "}
              </div>{" "}
              <button type="submit" className="nudge-footer-btn">
                {" "}
                <span>{t.copy}</span>{" "}
              </button>{" "}
            </form>{" "}
          </div>{" "}
        </div>{" "}
        <FooterStickers />
        <div className="mt-6 md:mt-8 pt-5 border-t border-border flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-muted px-6 sm:px-0 sm:pe-16">
          {" "}
          <p className="text-center sm:text-start">
            {" "}
            {t.rights}{" "}
          </p>{" "}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            {" "}
            <Link
              className="hover:text-foreground hover:underline underline-offset-4 transition-colors font-mono text-xs"
              href={`/${locale}/cv`}
            >
              {t.cvLink}
            </Link>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </footer>
  );
}
