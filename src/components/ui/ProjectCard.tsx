import type { Project, ProjectIcon } from "@/data/projects";

const ICONS: Record<ProjectIcon, React.ReactNode> = {
  smartphone: (
    <>
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect>
      <path d="M12 18h.01"></path>
    </>
  ),
  briefcase: (
    <>
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
      <rect width="20" height="14" x="2" y="6" rx="2"></rect>
    </>
  ),
  brain: (
    <>
      <path d="M12 18V5"></path>
      <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"></path>
      <path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"></path>
      <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"></path>
      <path d="M18 18a4 4 0 0 0 2-7.464"></path>
      <path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"></path>
      <path d="M6 18a4 4 0 0 1-2-7.464"></path>
      <path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"></path>
    </>
  ),
};

export default function ProjectCard({
  project: p,
  index,
  text,
}: {
  project: Project;
  index: number;
  text: { title: string; category: string; description: string };
}) {
  return (
    <a
      aria-label={text.title}
        className="fcard"
        href={p.repo}
        target="_blank"
        rel="noreferrer"
        style={{
          "--fcard-sky-a": p.theme.skyA,
          "--fcard-sky-b": p.theme.skyB,
          "--fcard-sky-c": p.theme.skyC,
          "--fcard-accent": p.theme.accent,
          "--fcard-bezel-dark": p.theme.bezelDark,
          "--fcard-bezel-light": p.theme.bezelLight,
        }}
      >
        <div className="fcard-viewport">
          <div className="fcard-backdrop" aria-hidden="true" />
          <div className="fcard-logo-stage" aria-hidden="true">
            <div className="fcard-logo-wrap">
              <img
                alt=""
                loading="lazy"
                decoding="async"
                className="fcard-logo-img"
                style={{
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  inset: 0,
                  color: "transparent",
                }}
                src={p.logo}
              />
            </div>
          </div>
          <div className="fcard-flap">
            <div className="fcard-tab-row">
              <div className="fcard-tab">
                <span className="fcard-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <svg
                className="fcard-curve"
                viewBox="0 0 56 44"
                width="56"
                height="44"
                aria-hidden="true"
              >
                <path d="M0 0 C22 0 30 44 56 44 L0 44 Z" fill="currentColor" />
              </svg>
              <div className="fcard-tab-gap" aria-hidden="true" />
            </div>
            <div className="fcard-surface">
              <span className="fcard-arrow" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="rtl:-scale-x-100"
                  aria-hidden="true"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </span>
              <div className="fcard-copy">
                <div className="fcard-meta">
                  <span className="fcard-cat">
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
                      aria-hidden="true"
                    >
                      {ICONS[p.icon]}
                    </svg>
                    <span>{text.category}</span>
                  </span>
                  <span className="fcard-year">{p.year}</span>
                </div>
                <h3 className="fcard-title">{text.title}</h3>
                <p className="fcard-desc">{text.description}</p>
              </div>
            </div>
          </div>
        </div>
    </a>
  );
}
