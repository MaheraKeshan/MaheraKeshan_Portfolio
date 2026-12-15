import Link from "next/link";

export default function Footer() {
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
            aria-label="Footer navigation"
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 lg:gap-14 flex-1 text-center sm:text-start"
          >
            {" "}
            <div className="flex flex-col items-center sm:items-start gap-2.5">
              {" "}
              <h3 className="nudge-footer-heading text-[1.4rem] md:text-[1.55rem]">
                {" "}
                Navigation{" "}
              </h3>{" "}
              <ul className="flex flex-col gap-1.5 text-[0.95rem] font-medium text-foreground/80">
                {" "}
                <li>
                  {" "}
                  <Link
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                    href="/en/projects"
                  >
                    All work
                  </Link>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <Link
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                    href="/en/certificates"
                  >
                    Certificates
                  </Link>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <Link
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                    href="/en/blog"
                  >
                    Blog
                  </Link>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <Link
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                    href="/en/archive"
                  >
                    Archive
                  </Link>{" "}
                </li>{" "}
              </ul>{" "}
            </div>{" "}
            <div className="flex flex-col items-center sm:items-start gap-2.5">
              {" "}
              <h3 className="nudge-footer-heading text-[1.4rem] md:text-[1.55rem]">
                {" "}
                Connect{" "}
              </h3>{" "}
              <ul className="flex flex-col gap-1.5 text-[0.95rem] font-medium text-foreground/80">
                {" "}
                <li>
                  {" "}
                  <a
                    href="https://github.com/abdalla-3077"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    GitHub
                  </a>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <a
                    href="https://www.linkedin.com/in/abdalla-ahmed-int/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    LinkedIn
                  </a>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <a
                    href="mailto:info@abdallaahmed.icu"
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    Email
                  </a>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=2001024131345"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    WhatsApp
                  </a>{" "}
                </li>{" "}
              </ul>{" "}
            </div>{" "}
            <div className="flex flex-col items-center sm:items-start gap-2.5">
              {" "}
              <h3 className="nudge-footer-heading text-[1.4rem] md:text-[1.55rem]">
                {" "}
                Workspace{" "}
              </h3>{" "}
              <ul className="flex flex-col gap-1.5 text-[0.95rem] font-medium text-foreground/80">
                {" "}
                <li>Cairo, Egypt · UTC+2</li>{" "}
                <li className="inline-flex items-center justify-center sm:justify-start gap-2 font-mono text-[0.84rem] text-secondary">
                  {" "}
                  <span
                    className="inline-block w-2 h-2 rounded-full bg-secondary shrink-0"
                    aria-hidden="true"
                  ></span>
                  <span className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                    <span>git: open to work</span>
                  </span>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <a
                    href="https://cal.com/abdullah-ahmed-ssjoni"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:text-primary-strong hover:underline underline-offset-4 transition-colors font-semibold"
                  >
                    <span>Book a 1:1 call</span>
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
              Run a command or copy my email.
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
                  placeholder="info@abdallaahmed.icu or 'help'"
                  autoComplete="off"
                  spellCheck="false"
                  className="nudge-footer-input"
                  defaultValue=""
                />{" "}
              </div>{" "}
              <button type="submit" className="nudge-footer-btn">
                {" "}
                <span>COPY</span>{" "}
              </button>{" "}
            </form>{" "}
          </div>{" "}
        </div>{" "}
        <div dir="ltr" className="nudge-footer-stage mt-10 md:mt-14">
          {" "}
          <div className="nudge-footer-wordmark" aria-hidden="true">
            ABDALLA
          </div>{" "}
          <div
            aria-hidden="true"
            className="nudge-piece"
            style={{
              "--nx": "16%",
              "--ny": "82%",
              "--ns": "11.2%",
              "--nmx": "15%",
              "--nmy": "82%",
              "--nms": "17%",
              transform:
                "translate(-50%, -50%) translate3d(0px, 0px, 0px)\n                  rotate(-14deg)",
            }}
          >
            {" "}
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full"
              aria-hidden="true"
            >
              {" "}
              <path
                d="M18 46 L30 22 Q33 17 39 17 H81 Q87 17 90 22 L102 46 L106 86 Q106 96 96 98 L24 98 Q14 96 14 86 Z"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
                strokeLinejoin="round"
              ></path>{" "}
              <path
                d="M17 78 L27 65 M103 78 L93 65 M24 92 H96"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.45"
              ></path>{" "}
              <rect
                x="27"
                y="22"
                width="66"
                height="48"
                rx="12"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
              ></rect>{" "}
              <path
                d="M47 40 L38 46 L47 52 M73 40 L82 46 L73 52 M64 36 L56 56"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>{" "}
            </svg>{" "}
          </div>{" "}
          <div
            aria-hidden="true"
            className="nudge-piece nudge-piece--desktop-only"
            style={{
              "--nx": "29%",
              "--ny": "26%",
              "--ns": "11.8%",
              transform:
                "translate(-50%, -50%) translate3d(0px, 0px, 0px)\n                  rotate(7deg)",
            }}
          >
            {" "}
            <svg
              viewBox="0 0 128 112"
              className="w-full h-full"
              aria-hidden="true"
            >
              {" "}
              <rect
                x="16"
                y="20"
                width="100"
                height="78"
                rx="14"
                fill="var(--nf-sticker-ink)"
              ></rect>{" "}
              <rect
                x="10"
                y="14"
                width="100"
                height="78"
                rx="14"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
              ></rect>{" "}
              <line
                x1="10"
                y1="36"
                x2="110"
                y2="36"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3"
              ></line>{" "}
              <circle cx="25" cy="25" r="3.5" fill="var(--primary)"></circle>{" "}
              <circle
                cx="37"
                cy="25"
                r="3.5"
                fill="var(--nf-sticker-ink)"
                opacity="0.65"
              ></circle>{" "}
              <circle
                cx="49"
                cy="25"
                r="3.5"
                fill="var(--nf-sticker-ink)"
                opacity="0.4"
              ></circle>{" "}
              <path
                d="M26 52 L39 60 L26 68"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>{" "}
              <line
                x1="46"
                y1="70"
                x2="66"
                y2="70"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="4"
                strokeLinecap="round"
              ></line>{" "}
              <line
                x1="26"
                y1="80"
                x2="86"
                y2="80"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="2.8"
                strokeLinecap="round"
                opacity="0.45"
              ></line>{" "}
            </svg>{" "}
          </div>{" "}
          <div
            aria-hidden="true"
            className="nudge-piece"
            style={{
              "--nx": "50%",
              "--ny": "56%",
              "--ns": "12.6%",
              "--nmx": "52%",
              "--nmy": "53%",
              "--nms": "18.5%",
              transform:
                "translate(-50%, -50%) translate3d(0px, 0px, 0px)\n                  rotate(-4deg)",
            }}
          >
            {" "}
            <svg
              viewBox="0 0 130 120"
              className="w-full h-full"
              aria-hidden="true"
            >
              {" "}
              <path
                d="M65 8 C74 8 80 14 86 15 C94 16 102 14 108 21 C114 27 112 35 115 43 C119 50 124 57 122 66 C120 75 113 79 111 87 C109 95 108 103 99 107 C91 110 83 106 75 109 C68 112 60 116 52 112 C44 108 38 104 30 104 C21 104 14 98 13 89 C12 81 17 74 13 66 C9 58 6 50 10 42 C14 34 22 32 26 24 C30 16 37 11 46 13 C54 15 58 8 65 8 Z"
                fill="var(--primary)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.2"
                strokeLinejoin="round"
              ></path>{" "}
              <text
                x="65"
                y="53"
                textAnchor="middle"
                fill="var(--primary-foreground)"
                fontSize="27"
                fontWeight="700"
                style={{
                  fontFamily: "var(--font-lilita), Impact, sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                {" "}
                DEV{" "}
              </text>{" "}
              <text
                x="65"
                y="80"
                textAnchor="middle"
                fill="var(--primary-foreground)"
                fontSize="26"
                fontWeight="700"
                style={{
                  fontFamily: "var(--font-lilita), Impact, sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                {" "}
                CLUB{" "}
              </text>{" "}
              <circle
                cx="52"
                cy="92"
                r="3.4"
                fill="var(--primary-foreground)"
              ></circle>{" "}
              <circle
                cx="65"
                cy="94"
                r="3.4"
                fill="var(--primary-foreground)"
              ></circle>{" "}
              <circle
                cx="78"
                cy="92"
                r="3.4"
                fill="var(--primary-foreground)"
              ></circle>{" "}
            </svg>{" "}
          </div>{" "}
          <div
            aria-hidden="true"
            className="nudge-piece"
            style={{
              "--nx": "72%",
              "--ny": "80%",
              "--ns": "11.5%",
              "--nmx": "85%",
              "--nmy": "79%",
              "--nms": "17%",
              transform:
                "translate(-50%, -50%) translate3d(0px, 0px, 0px)\n                  rotate(-5deg)",
            }}
          >
            {" "}
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full"
              aria-hidden="true"
            >
              {" "}
              <path
                d="M38 28 C34 20 44 15 39 8 M56 26 C52 18 62 12 57 5 M74 28 C70 20 80 15 75 8"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="3.5"
                strokeLinecap="round"
              ></path>{" "}
              <path
                d="M84 48 H94 C103 48 106 56 106 64 C106 72 102 80 93 80 H84"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
                strokeLinecap="round"
              ></path>{" "}
              <path
                d="M85 56 H92 C96 56 98 60 98 64 C98 68 96 72 91 72 H85"
                fill="var(--nf-sticker-ink)"
              ></path>{" "}
              <path
                d="M22 40 H86 V78 C86 94 74 104 54 104 C34 104 22 94 22 78 Z"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
                strokeLinejoin="round"
              ></path>{" "}
              <ellipse
                cx="54"
                cy="40"
                rx="32"
                ry="7"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
              ></ellipse>{" "}
              <ellipse
                cx="54"
                cy="40"
                rx="24"
                ry="3.8"
                fill="var(--nf-sticker-ink)"
                opacity="0.22"
              ></ellipse>{" "}
              <text
                x="54"
                y="80"
                textAnchor="middle"
                fill="var(--nf-sticker-ink)"
                fontSize="26"
                fontWeight="700"
                style={{ fontFamily: "var(--font-mono), monospace" }}
              >
                {" "}
                {"{"} {"}"}{" "}
              </text>{" "}
            </svg>{" "}
          </div>{" "}
          <div
            aria-hidden="true"
            className="nudge-piece nudge-piece--desktop-only"
            style={{
              "--nx": "86%",
              "--ny": "27%",
              "--ns": "11.2%",
              transform:
                "translate(-50%, -50%) translate3d(0px, 0px, 0px)\n                  rotate(11deg)",
            }}
          >
            {" "}
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full"
              aria-hidden="true"
            >
              {" "}
              <circle
                cx="95"
                cy="24"
                r="3.5"
                fill="var(--primary)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="2.2"
              ></circle>{" "}
              <circle
                cx="105"
                cy="34"
                r="2.5"
                fill="var(--primary)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="1.8"
              ></circle>{" "}
              <path
                d="M60 102 C56 99 16 72 16 42 C16 25 29 14 44 14 C53 14 58 19 60 24 C62 19 67 14 76 14 C91 14 104 25 104 42 C104 72 64 99 60 102 Z"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
                strokeLinejoin="round"
              ></path>{" "}
              <path
                d="M35 34 L37 40 L43 42 L37 44 L35 50 L33 44 L27 42 L33 40 Z"
                fill="var(--primary)"
              ></path>{" "}
              <path
                d="M49 52 L40 60 L49 68 M71 52 L80 60 L71 68 M63 48 L57 72"
                fill="none"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>{" "}
            </svg>{" "}
          </div>{" "}
        </div>{" "}
        <div className="mt-6 md:mt-8 pt-5 border-t border-border flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-muted px-6 sm:px-0 sm:pe-16">
          {" "}
          <p className="text-center sm:text-start">
            {" "}
            © 2026 Abdalla Ahmed. All rights reserved.{" "}
          </p>{" "}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            {" "}
            <Link
              className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
              href="/en/privacy"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="opacity-50">
              ·
            </span>
            <Link
              className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
              href="/en/cookie-policy"
            >
              Cookie Policy
            </Link>
            <span aria-hidden="true" className="opacity-50">
              ·
            </span>
            <Link
              className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
              href="/en/report-issue"
            >
              Report issue
            </Link>
            <span aria-hidden="true" className="opacity-50">
              ·
            </span>
            <Link
              className="hover:text-foreground hover:underline underline-offset-4 transition-colors font-mono text-xs"
              href="/en/cv/ats"
            >
              CV
            </Link>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </footer>
  );
}
