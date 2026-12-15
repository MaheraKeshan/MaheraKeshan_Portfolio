import Link from "next/link";

export default function Certifications() {
  return (
    <section id="certifications" className="mb-32 relative z-10 scroll-mt-28">
      {" "}
      <div className="portfolio-container">
        {" "}
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 sm:mb-9">
          {" "}
          <div className="min-w-0">
            {" "}
            <div className="portfolio-section-heading portfolio-section-heading--flush">
              {" "}
              <span className="portfolio-eyebrow">
                Credentials & Badges
              </span>{" "}
              <h2 className="portfolio-section-title">
                {" "}
                Professional Credentials{" "}
              </h2>{" "}
              <p className="portfolio-section-description">
                {" "}
                20 verified certificates and 5 official skill badges across
                cloud, AI, security, and full-stack engineering.{" "}
              </p>{" "}
            </div>{" "}
          </div>{" "}
          <div className="shrink-0">
            {" "}
            <span className="inline-block" tabIndex={0}>
              <Link
                aria-label="View All Credentials"
                className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary touch-manipulation select-none active:scale-[0.97] bg-foreground/5 text-foreground border border-border hover:border-border-strong hover:bg-foreground/10"
                href="/en/certificates"
              >
                View All Credentials
                <span
                  className="inline-flex shrink-0 transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-up-right"
                    aria-hidden="true"
                  >
                    {" "}
                    <path d="M7 7h10v10"></path> <path d="M7 17 17 7"></path>
                  </svg>
                </span>
              </Link>
            </span>{" "}
          </div>{" "}
        </div>{" "}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-border">
          {" "}
          <div
            role="tablist"
            aria-label="Credentials & Badges"
            className="flex flex-nowrap gap-x-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-x-8"
          >
            {" "}
            <button
              type="button"
              role="tab"
              id="R15lf6ivb-kind-all"
              aria-selected="true"
              aria-controls="R15lf6ivb-credentials-panel"
              tabIndex={0}
              className="relative flex min-h-[44px] shrink-0 items-center gap-2 pb-3 text-xs font-semibold transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-sm text-primary-strong"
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
                className="lucide lucide-layers"
                aria-hidden="true"
              >
                {" "}
                <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path>{" "}
                <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path>{" "}
                <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path>
              </svg>
              <span>All</span>
              <span
                aria-hidden="true"
                className="font-mono text-[11px] tabular-nums opacity-80"
              >
                25
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-[2px] bg-primary"
              ></span>
            </button>
            <button
              type="button"
              role="tab"
              id="R15lf6ivb-kind-certificate"
              aria-selected="false"
              aria-controls="R15lf6ivb-credentials-panel"
              tabIndex={-1}
              className="relative flex min-h-[44px] shrink-0 items-center gap-2 pb-3 text-xs font-semibold transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-sm text-muted hover:text-foreground"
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
                className="lucide lucide-award"
                aria-hidden="true"
              >
                {" "}
                <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>{" "}
                <circle cx="12" cy="8" r="6"></circle>
              </svg>
              <span>Certificates</span>
              <span
                aria-hidden="true"
                className="font-mono text-[11px] tabular-nums opacity-80"
              >
                20
              </span>
            </button>
            <button
              type="button"
              role="tab"
              id="R15lf6ivb-kind-badge"
              aria-selected="false"
              aria-controls="R15lf6ivb-credentials-panel"
              tabIndex={-1}
              className="relative flex min-h-[44px] shrink-0 items-center gap-2 pb-3 text-xs font-semibold transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-sm text-muted hover:text-foreground"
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
                className="lucide lucide-badge-check"
                aria-hidden="true"
              >
                {" "}
                <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path>{" "}
                <path d="m9 12 2 2 4-4"></path>
              </svg>
              <span>Skill Badges</span>
              <span
                aria-hidden="true"
                className="font-mono text-[11px] tabular-nums opacity-80"
              >
                05
              </span>{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
        <div
          role="group"
          aria-label="All Issuers"
          className="mb-6 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {" "}
          <button
            type="button"
            aria-pressed="true"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-primary/55 bg-primary/12 text-primary-strong"
          >
            {" "}
            <span>All Issuers</span>
            <span className="font-mono text-[11px] tabular-nums opacity-75">
              25
            </span>
          </button>
          <button
            type="button"
            aria-pressed="false"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-border bg-card-bg-soft text-muted hover:border-border-strong hover:text-foreground"
          >
            {" "}
            <img
              alt=""
              loading="lazy"
              width="16"
              height="16"
              decoding="async"
              data-nimg="1"
              className="h-4 w-4 shrink-0 rounded-full bg-white object-cover"
              style={{ color: "transparent" }}
              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780266177/portfolio/badge-providers/google.png"
            />
            <span>Google</span>
            <span className="font-mono text-[11px] tabular-nums opacity-70">
              04
            </span>
          </button>
          <button
            type="button"
            aria-pressed="false"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-border bg-card-bg-soft text-muted hover:border-border-strong hover:text-foreground"
          >
            {" "}
            <img
              alt=""
              loading="lazy"
              width="16"
              height="16"
              decoding="async"
              data-nimg="1"
              className="h-4 w-4 shrink-0 rounded-full bg-white object-cover"
              style={{ color: "transparent" }}
              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780266755/portfolio/badge-providers/cisco.png"
            />
            <span>Cisco</span>
            <span className="font-mono text-[11px] tabular-nums opacity-70">
              02
            </span>
          </button>
          <button
            type="button"
            aria-pressed="false"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-border bg-card-bg-soft text-muted hover:border-border-strong hover:text-foreground"
          >
            {" "}
            <img
              alt=""
              loading="lazy"
              width="16"
              height="16"
              decoding="async"
              data-nimg="1"
              className="h-4 w-4 shrink-0 rounded-full bg-white object-cover"
              style={{ color: "transparent" }}
              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065661/portfolio/issuers/claude.jpg"
            />
            <span>Anthropic Academy</span>
            <span className="font-mono text-[11px] tabular-nums opacity-70">
              05
            </span>
          </button>
          <button
            type="button"
            aria-pressed="false"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-border bg-card-bg-soft text-muted hover:border-border-strong hover:text-foreground"
          >
            {" "}
            <img
              alt=""
              loading="lazy"
              width="16"
              height="16"
              decoding="async"
              data-nimg="1"
              className="h-4 w-4 shrink-0 rounded-full bg-white object-cover"
              style={{ color: "transparent" }}
              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065662/portfolio/issuers/616168209-1359056379584536-4030440422209055362-n.jpg"
            />
            <span>Injaz Egypt</span>
            <span className="font-mono text-[11px] tabular-nums opacity-70">
              01
            </span>
          </button>
          <button
            type="button"
            aria-pressed="false"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-border bg-card-bg-soft text-muted hover:border-border-strong hover:text-foreground"
          >
            {" "}
            <img
              alt=""
              loading="lazy"
              width="16"
              height="16"
              decoding="async"
              data-nimg="1"
              className="h-4 w-4 shrink-0 rounded-full bg-white object-cover"
              style={{ color: "transparent" }}
              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065659/portfolio/issuers/mahara.jpg"
            />
            <span>Mahara-Tech</span>
            <span className="font-mono text-[11px] tabular-nums opacity-70">
              02
            </span>
          </button>
          <button
            type="button"
            aria-pressed="false"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-border bg-card-bg-soft text-muted hover:border-border-strong hover:text-foreground"
          >
            {" "}
            <img
              alt=""
              loading="lazy"
              width="16"
              height="16"
              decoding="async"
              data-nimg="1"
              className="h-4 w-4 shrink-0 rounded-full bg-white object-cover"
              style={{ color: "transparent" }}
              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065658/portfolio/issuers/square-linkedin-logo-isolated-white-background-469489-892.avif"
            />
            <span>Linked in learning</span>
            <span className="font-mono text-[11px] tabular-nums opacity-70">
              02
            </span>
          </button>
          <button
            type="button"
            aria-pressed="false"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-border bg-card-bg-soft text-muted hover:border-border-strong hover:text-foreground"
          >
            {" "}
            <img
              alt=""
              loading="lazy"
              width="16"
              height="16"
              decoding="async"
              data-nimg="1"
              className="h-4 w-4 shrink-0 rounded-full bg-white object-cover"
              style={{ color: "transparent" }}
              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065656/portfolio/issuers/udemy-app-icon.webp"
            />
            <span>Udemy</span>
            <span className="font-mono text-[11px] tabular-nums opacity-70">
              03
            </span>
          </button>
          <button
            type="button"
            aria-pressed="false"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-border bg-card-bg-soft text-muted hover:border-border-strong hover:text-foreground"
          >
            {" "}
            <img
              alt=""
              loading="lazy"
              width="16"
              height="16"
              decoding="async"
              data-nimg="1"
              className="h-4 w-4 shrink-0 rounded-full bg-white object-cover"
              style={{ color: "transparent" }}
              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065654/portfolio/issuers/Edraak.jpg"
            />
            <span>Edraak</span>
            <span className="font-mono text-[11px] tabular-nums opacity-70">
              03
            </span>
          </button>
          <button
            type="button"
            aria-pressed="false"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-border bg-card-bg-soft text-muted hover:border-border-strong hover:text-foreground"
          >
            {" "}
            <img
              alt=""
              loading="lazy"
              width="16"
              height="16"
              decoding="async"
              data-nimg="1"
              className="h-4 w-4 shrink-0 rounded-full bg-white object-cover"
              style={{ color: "transparent" }}
              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065653/portfolio/issuers/Mongo.webp"
            />
            <span>MongoDB</span>
            <span className="font-mono text-[11px] tabular-nums opacity-70">
              02
            </span>
          </button>
          <button
            type="button"
            aria-pressed="false"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-border bg-card-bg-soft text-muted hover:border-border-strong hover:text-foreground"
          >
            {" "}
            <img
              alt=""
              loading="lazy"
              width="16"
              height="16"
              decoding="async"
              data-nimg="1"
              className="h-4 w-4 shrink-0 rounded-full bg-white object-cover"
              style={{ color: "transparent" }}
              src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065655/portfolio/issuers/01-8-bar-positive.jpg"
            />
            <span>IBM-SkillsBuild</span>
            <span className="font-mono text-[11px] tabular-nums opacity-70">
              01
            </span>{" "}
          </button>{" "}
        </div>{" "}
        <div className="">
          {" "}
          <div
            role="tabpanel"
            id="R15lf6ivb-credentials-panel"
            aria-labelledby="R15lf6ivb-kind-all"
          >
            {" "}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Interactive credentials showcase"
              tabIndex={0}
              className="cred-deck-shell focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {" "}
              <div className="cred-deck-topbar">
                {" "}
                <div className="flex min-w-0 items-center gap-2.5">
                  {" "}
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-primary shadow-[0_0_0_4px_var(--primary-glow)]"
                  ></span>
                  <span className="truncate text-xs font-semibold tracking-wide text-foreground">
                    Credentials & Badges
                  </span>
                  <span className="hidden text-[11px] text-muted-soft lg:inline">
                    · Drag, click side cards, or use arrow keys
                  </span>{" "}
                </div>{" "}
                <p
                  dir="ltr"
                  aria-live="polite"
                  className="shrink-0 font-mono text-xs font-semibold tabular-nums tracking-[0.16em] text-muted"
                >
                  {" "}
                  <span className="text-foreground">01</span>
                  <span aria-hidden="true"> / 25</span>{" "}
                </p>{" "}
              </div>{" "}
              <div className="cred-deck-stage">
                {" "}
                <button
                  type="button"
                  data-offset="0"
                  aria-current="true"
                  tabIndex={0}
                  aria-label="Open full preview of Introduction to Responsible AI"
                  className="cred-deck-card group"
                >
                  {" "}
                  <div className="cred-deck-card-inner is-badge">
                    {" "}
                    <img
                      alt="Introduction to Responsible AI"
                      draggable="false"
                      loading="eager"
                      decoding="async"
                      data-nimg="fill"
                      className="pointer-events-none select-none object-contain transition-transform duration-500 ease-[var(--ease-out-expo)] p-7 sm:p-10 group-hover:scale-[1.02]"
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        left: "0",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        color: "transparent",
                      }}
                      src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780265758/portfolio/skill-badges/intro-responsible-ai.png"
                    />{" "}
                    <div className="cred-deck-scrim" aria-hidden="true"></div>{" "}
                    <span className="cred-deck-pill">
                      <img
                        alt=""
                        loading="lazy"
                        width="16"
                        height="16"
                        decoding="async"
                        data-nimg="1"
                        className="h-4 w-4 shrink-0 rounded-full object-cover"
                        style={{ color: "transparent" }}
                        src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780266177/portfolio/badge-providers/google.png"
                      />
                      <span className="truncate">Google</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 end-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-surface/90 text-muted opacity-0 backdrop-blur-md transition-opacity duration-300 ease-[var(--ease-out-expo)] group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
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
                        className="lucide lucide-zoom-in"
                        aria-hidden="true"
                      >
                        {" "}
                        <circle cx="11" cy="11" r="8"></circle>{" "}
                        <line x1="21" x2="16.65" y1="21" y2="16.65"></line>{" "}
                        <line x1="11" x2="11" y1="8" y2="14"></line>{" "}
                        <line x1="8" x2="14" y1="11" y2="11"></line>
                      </svg>
                    </span>{" "}
                  </div>
                </button>
                <button
                  type="button"
                  data-offset="1"
                  tabIndex={0}
                  aria-label="View Introduction to Image Generation"
                  className="cred-deck-card group"
                >
                  {" "}
                  <div className="cred-deck-card-inner is-badge">
                    {" "}
                    <img
                      alt=""
                      aria-hidden="true"
                      draggable="false"
                      loading="eager"
                      decoding="async"
                      data-nimg="fill"
                      className="pointer-events-none select-none object-contain transition-transform duration-500 ease-[var(--ease-out-expo)] p-7 sm:p-10"
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        left: "0",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        color: "transparent",
                      }}
                      src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780269600/portfolio/skill-badges/google-intro-image-generation.png"
                    />{" "}
                    <div className="cred-deck-scrim" aria-hidden="true"></div>{" "}
                    <span className="cred-deck-pill">
                      <img
                        alt=""
                        loading="lazy"
                        width="16"
                        height="16"
                        decoding="async"
                        data-nimg="1"
                        className="h-4 w-4 shrink-0 rounded-full object-cover"
                        style={{ color: "transparent" }}
                        src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780266177/portfolio/badge-providers/google.png"
                      />
                      <span className="truncate">Google</span>
                    </span>{" "}
                  </div>
                </button>
                <button
                  type="button"
                  data-offset="2"
                  tabIndex={0}
                  aria-label="View Cisco Networking Academy Learn-A-Thon 2026"
                  className="cred-deck-card group"
                >
                  {" "}
                  <div className="cred-deck-card-inner is-badge">
                    {" "}
                    <img
                      alt=""
                      aria-hidden="true"
                      draggable="false"
                      loading="lazy"
                      decoding="async"
                      data-nimg="fill"
                      className="pointer-events-none select-none object-contain transition-transform duration-500 ease-[var(--ease-out-expo)] p-7 sm:p-10"
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        left: "0",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        color: "transparent",
                      }}
                      src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780266741/portfolio/skill-badges/cisco-networking-academy-learn-a-thon-2026.png"
                    />{" "}
                    <div className="cred-deck-scrim" aria-hidden="true"></div>{" "}
                    <span className="cred-deck-pill">
                      <img
                        alt=""
                        loading="lazy"
                        width="16"
                        height="16"
                        decoding="async"
                        data-nimg="1"
                        className="h-4 w-4 shrink-0 rounded-full object-cover"
                        style={{ color: "transparent" }}
                        src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780266755/portfolio/badge-providers/cisco.png"
                      />
                      <span className="truncate">Cisco</span>
                    </span>{" "}
                  </div>
                </button>
                <button
                  type="button"
                  data-offset="3"
                  aria-hidden="true"
                  tabIndex={-1}
                  aria-label="View Introduction to reCAPTCHA"
                  className="cred-deck-card group"
                >
                  {" "}
                  <div className="cred-deck-card-inner is-badge">
                    {" "}
                    <img
                      alt=""
                      aria-hidden="true"
                      draggable="false"
                      loading="lazy"
                      decoding="async"
                      data-nimg="fill"
                      className="pointer-events-none select-none object-contain transition-transform duration-500 ease-[var(--ease-out-expo)] p-7 sm:p-10"
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        left: "0",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        color: "transparent",
                      }}
                      src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780265758/portfolio/skill-badges/intro-recaptcha.png"
                    />{" "}
                    <div className="cred-deck-scrim" aria-hidden="true"></div>{" "}
                    <span className="cred-deck-pill">
                      <img
                        alt=""
                        loading="lazy"
                        width="16"
                        height="16"
                        decoding="async"
                        data-nimg="1"
                        className="h-4 w-4 shrink-0 rounded-full object-cover"
                        style={{ color: "transparent" }}
                        src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780266177/portfolio/badge-providers/google.png"
                      />
                      <span className="truncate">Google</span>
                    </span>{" "}
                  </div>
                </button>
                <button
                  type="button"
                  data-offset="-3"
                  aria-hidden="true"
                  tabIndex={-1}
                  aria-label="View User Experience Design"
                  className="cred-deck-card group"
                >
                  {" "}
                  <div className="cred-deck-card-inner">
                    {" "}
                    <img
                      alt=""
                      aria-hidden="true"
                      draggable="false"
                      loading="lazy"
                      decoding="async"
                      data-nimg="fill"
                      className="pointer-events-none select-none object-contain transition-transform duration-500 ease-[var(--ease-out-expo)] p-2 sm:p-3"
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        left: "0",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        color: "transparent",
                      }}
                      src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065667/portfolio/certificates/1766675895187-3e159910-7944-4c6d-8a7c-3f92556b6f07-1.png"
                    />{" "}
                    <div className="cred-deck-scrim" aria-hidden="true"></div>{" "}
                    <span className="cred-deck-pill">
                      <img
                        alt=""
                        loading="lazy"
                        width="16"
                        height="16"
                        decoding="async"
                        data-nimg="1"
                        className="h-4 w-4 shrink-0 rounded-full object-cover"
                        style={{ color: "transparent" }}
                        src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065654/portfolio/issuers/Edraak.jpg"
                      />
                      <span className="truncate">Edraak</span>
                    </span>{" "}
                  </div>
                </button>
                <button
                  type="button"
                  data-offset="-2"
                  tabIndex={0}
                  aria-label="View User Experience Research"
                  className="cred-deck-card group"
                >
                  {" "}
                  <div className="cred-deck-card-inner">
                    {" "}
                    <img
                      alt=""
                      aria-hidden="true"
                      draggable="false"
                      loading="lazy"
                      decoding="async"
                      data-nimg="fill"
                      className="pointer-events-none select-none object-contain transition-transform duration-500 ease-[var(--ease-out-expo)] p-2 sm:p-3"
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        left: "0",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        color: "transparent",
                      }}
                      src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065666/portfolio/certificates/en-certificate.png"
                    />{" "}
                    <div className="cred-deck-scrim" aria-hidden="true"></div>{" "}
                    <span className="cred-deck-pill">
                      <img
                        alt=""
                        loading="lazy"
                        width="16"
                        height="16"
                        decoding="async"
                        data-nimg="1"
                        className="h-4 w-4 shrink-0 rounded-full object-cover"
                        style={{ color: "transparent" }}
                        src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065654/portfolio/issuers/Edraak.jpg"
                      />
                      <span className="truncate">Edraak</span>
                    </span>{" "}
                  </div>
                </button>
                <button
                  type="button"
                  data-offset="-1"
                  tabIndex={0}
                  aria-label="View Securing MongoDB Self-Managed"
                  className="cred-deck-card group"
                >
                  {" "}
                  <div className="cred-deck-card-inner">
                    {" "}
                    <img
                      alt=""
                      aria-hidden="true"
                      draggable="false"
                      loading="eager"
                      decoding="async"
                      data-nimg="fill"
                      className="pointer-events-none select-none object-contain transition-transform duration-500 ease-[var(--ease-out-expo)] p-2 sm:p-3"
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        left: "0",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        color: "transparent",
                      }}
                      src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065664/portfolio/certificates/Skills-Cert20251225-30-lzmlzc.png"
                    />{" "}
                    <div className="cred-deck-scrim" aria-hidden="true"></div>{" "}
                    <span className="cred-deck-pill">
                      <img
                        alt=""
                        loading="lazy"
                        width="16"
                        height="16"
                        decoding="async"
                        data-nimg="1"
                        className="h-4 w-4 shrink-0 rounded-full object-cover"
                        style={{ color: "transparent" }}
                        src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065653/portfolio/issuers/Mongo.webp"
                      />
                      <span className="truncate">MongoDB</span>
                    </span>{" "}
                  </div>{" "}
                </button>{" "}
              </div>{" "}
              <div className="cred-deck-footer">
                {" "}
                <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
                  {" "}
                  <div className="min-w-0">
                    {" "}
                    <div className="min-w-0">
                      {" "}
                      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                        {" "}
                        <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-semibold border-primary/35 bg-primary/10 text-primary-strong">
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
                            className="lucide lucide-badge-check"
                            aria-hidden="true"
                          >
                            {" "}
                            <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path>{" "}
                            <path d="m9 12 2 2 4-4"></path>
                          </svg>
                          <span>Skill Badge</span>
                        </span>
                        <span className="font-mono text-[11px] font-medium tabular-nums text-muted">
                          May 31, 2026
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-secondary">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-secondary"
                          ></span>
                          Verified credential
                        </span>{" "}
                      </div>{" "}
                      <h3 className="font-display text-lg font-semibold leading-snug text-foreground sm:text-2xl">
                        {" "}
                        Introduction to Responsible AI{" "}
                      </h3>{" "}
                      <p className="mt-1.5 flex items-center gap-2 text-sm text-muted">
                        {" "}
                        <img
                          alt=""
                          loading="lazy"
                          width="18"
                          height="18"
                          decoding="async"
                          data-nimg="1"
                          className="h-4.5 w-4.5 shrink-0 rounded-full border border-border bg-white object-cover"
                          style={{ color: "transparent" }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780266177/portfolio/badge-providers/google.png"
                        />
                        <span className="truncate font-medium text-foreground/85">
                          Google
                        </span>{" "}
                      </p>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
                    {" "}
                    <button
                      type="button"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border-strong bg-background/70 px-4 py-2 text-xs font-semibold text-foreground transition-colors duration-300 ease-[var(--ease-out-expo)] hover:border-primary/50 hover:text-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm"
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
                        className="lucide lucide-zoom-in"
                        aria-hidden="true"
                      >
                        {" "}
                        <circle cx="11" cy="11" r="8"></circle>{" "}
                        <line x1="21" x2="16.65" y1="21" y2="16.65"></line>{" "}
                        <line x1="11" x2="11" y1="8" y2="14"></line>{" "}
                        <line x1="8" x2="14" y1="11" y2="11"></line>
                      </svg>
                      <span>Inspect</span>
                    </button>
                    <a
                      href="https://www.skills.google/public_profiles/692695b1-ce17-42a0-af49-97f29ed297a5/badges/24587164"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-[transform,background-color] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:bg-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm"
                    >
                      <span>Verify Badge</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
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
                        <path d="M7 7h10v10"></path>{" "}
                        <path d="M7 17 17 7"></path>
                      </svg>
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                  {" "}
                  <div
                    className="cred-deck-thumb-strip"
                    role="group"
                    aria-label="Interactive credentials showcase"
                  >
                    {" "}
                    <button
                      type="button"
                      aria-label="View Introduction to Responsible AI"
                      aria-current="true"
                      className="cred-deck-thumb is-active"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780265758/portfolio/skill-badges/intro-responsible-ai.png"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute -top-0.5 end-0.5 h-2 w-2 rounded-full border border-surface bg-primary"
                      ></span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Introduction to Image Generation"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780269600/portfolio/skill-badges/google-intro-image-generation.png"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute -top-0.5 end-0.5 h-2 w-2 rounded-full border border-surface bg-primary"
                      ></span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Cisco Networking Academy Learn-A-Thon 2026"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780266741/portfolio/skill-badges/cisco-networking-academy-learn-a-thon-2026.png"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute -top-0.5 end-0.5 h-2 w-2 rounded-full border border-surface bg-primary"
                      ></span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Introduction to reCAPTCHA"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780265758/portfolio/skill-badges/intro-recaptcha.png"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute -top-0.5 end-0.5 h-2 w-2 rounded-full border border-surface bg-primary"
                      ></span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Machine Learning Operations (MLOps) for Generative AI"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780265759/portfolio/skill-badges/mlops-generative-ai.png"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute -top-0.5 end-0.5 h-2 w-2 rounded-full border border-surface bg-primary"
                      ></span>
                    </button>
                    <button
                      type="button"
                      aria-label="View AI Fluency for Small Businesses"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780173443/portfolio/certificates/ai-fluency-small-businesses-anthropic-2026.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View AI Capabilities and Limitations"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065691/portfolio/certificates/certificate-b3mox4swm656-1778629514-aa-1.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Introduction to subagents"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065689/portfolio/certificates/certificate-xbprvtjo3na2-1778626176-1-1.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Introduction to Agent Skills"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065688/portfolio/certificates/certificate-pw9tejpcs49m-1778623446-1.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Boost Your Productivity with AI Tools"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065686/portfolio/certificates/Abdalla-Ahmed-Abdul-Halim-1.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Start Your Career in Digital Marketing"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065685/portfolio/certificates/Attendance-Certificate-page-0001.jpg"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Claude Code in Action"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065683/portfolio/certificates/da6ff976-1.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Introduction to Modern AI"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065682/portfolio/certificates/Introto-Modern-AIUpdate20260225-32-3mcj55-page-0001.jpg"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Database Fundamentals"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065680/portfolio/certificates/b276661a-1.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Practical GitHub Actions"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065679/portfolio/certificates/1768524784640.jpg"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Docker Compose: Simplified Multi-Container Application Management"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065677/portfolio/certificates/Docker-Linked-In-2026.jpg"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View GNU Nano in 30 minutes | Linux Terminal Productivity"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065676/portfolio/certificates/Nano.jpg"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Docker Fundamentals | Crash course for developers"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065675/portfolio/certificates/Docker.jpg"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Git Version Control | Git Essentials for Developers"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065673/portfolio/certificates/UC-7c69cfbf-ed83-4f4d-b6da-d9085a0967ca.jpg"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Gamification"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065671/portfolio/certificates/ar-certificate.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View MongoDB Encryption at Rest"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065670/portfolio/certificates/Mongo-DBEncryptionat-Restwith-BYOK-Badge20251225-33-qnvjmh.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Cybersecurity Fundamentals"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065669/portfolio/certificates/IBMDesign20251225-30-ielqry.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View User Experience Design"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065667/portfolio/certificates/1766675895187-3e159910-7944-4c6d-8a7c-3f92556b6f07-1.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View User Experience Research"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065666/portfolio/certificates/en-certificate.png"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="View Securing MongoDB Self-Managed"
                      className="cred-deck-thumb"
                    >
                      {" "}
                      <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius)*0.4)] bg-background">
                        <img
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-contain p-0.5"
                          style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: "0",
                            top: "0",
                            right: "0",
                            bottom: "0",
                            color: "transparent",
                          }}
                          src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065664/portfolio/certificates/Skills-Cert20251225-30-lzmlzc.png"
                        />
                      </span>{" "}
                    </button>{" "}
                  </div>{" "}
                  <div className="flex shrink-0 items-center gap-2">
                    {" "}
                    <button
                      type="button"
                      aria-label="Previous credential"
                      className="cred-deck-nav-btn"
                    >
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-left rtl:rotate-180"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="m12 19-7-7 7-7"></path>{" "}
                        <path d="M19 12H5"></path>{" "}
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Next credential"
                      className="cred-deck-nav-btn"
                    >
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-right rtl:rotate-180"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M5 12h14"></path>{" "}
                        <path d="m12 5 7 7-7 7"></path>{" "}
                      </svg>{" "}
                    </button>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
