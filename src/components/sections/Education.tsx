export default function Education() {
  return (
    <section
      id="education"
      aria-label="Education"
      className="home-stats-section py-10 md:py-14 border-y border-border"
    >
      {" "}
      <div className="portfolio-container">
        {" "}
        <div className="portfolio-section-heading mb-8 md:mb-10">
          {" "}
          <span className="portfolio-eyebrow">Education</span>{" "}
          <h2 className="portfolio-section-title">Academic background</h2>{" "}
        </div>
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border border border-border rounded-2xl overflow-hidden"
          role="list"
        >
          {" "}
          <div
            className="group flex flex-col gap-2 px-5 py-6 min-[400px]:px-6 min-[400px]:py-8 md:px-10 bg-background transition-colors duration-500 hover:bg-card-bg-soft"
            role="listitem"
          >
            {" "}
            <span className="text-xs font-medium text-primary">
              Sep 2023 – Sep 2026 · Graduated
            </span>
            <span className="text-lg md:text-xl font-bold text-foreground">
              BSc (Hons) Software Engineering (Top-Up)
            </span>
            <span className="text-sm text-muted">
              Second Class Upper Division
            </span>
            <span className="text-xs leading-relaxed text-muted-soft">
              London Metropolitan University (UK) · via ESOFT Metro Campus
            </span>{" "}
          </div>{" "}
          <div
            className="group flex flex-col gap-2 px-5 py-6 min-[400px]:px-6 min-[400px]:py-8 md:px-10 bg-background transition-colors duration-500 hover:bg-card-bg-soft"
            role="listitem"
          >
            {" "}
            <span className="text-xs font-medium text-primary">
              Sep 2023 – Sep 2025
            </span>
            <span className="text-lg md:text-xl font-bold text-foreground">
              Pearson BTEC Level 5 HND in Computing
            </span>
            <span className="text-sm text-muted">Software Engineering</span>
            <span className="text-xs leading-relaxed text-muted-soft">
              ESOFT Metro Campus
            </span>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
