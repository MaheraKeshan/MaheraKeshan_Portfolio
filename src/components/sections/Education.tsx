import { Reveal, Stagger } from "@/components/anim";
import type { Dict } from "@/data/i18n";

export default function Education({ dict }: { dict: Dict }) {
  return (
    <section
      id="education"
      aria-label={dict.education.eyebrow}
      className="home-stats-section py-10 md:py-14 border-y border-border"
    >
      {" "}
      <div className="portfolio-container">
        {" "}
        <Stagger className="portfolio-section-heading mb-8 md:mb-10">
          {" "}
          <Reveal>
            <span className="portfolio-eyebrow">{dict.education.eyebrow}</span>
          </Reveal>{" "}
          <Reveal>
            <h2 className="portfolio-section-title">{dict.education.title}</h2>
          </Reveal>{" "}
        </Stagger>
        <Stagger
          className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border border border-border rounded-2xl overflow-hidden"
          role="list"
        >
          {" "}
          {dict.education.items.map((item) => (
            <Reveal
              key={item.title}
              className="group flex flex-col gap-2 px-5 py-6 min-[400px]:px-6 min-[400px]:py-8 md:px-10 bg-background transition-colors duration-500 hover:bg-card-bg-soft"
              role="listitem"
            >
              {" "}
              <span className="text-xs font-medium text-primary">
                {item.period}
              </span>
              <span className="text-lg md:text-xl font-bold text-foreground">
                {item.title}
              </span>
              <span className="text-sm text-muted">{item.subtitle}</span>
              <span className="text-xs leading-relaxed text-muted-soft">
                {item.institution}
              </span>{" "}
            </Reveal>
          ))}{" "}
        </Stagger>{" "}
      </div>{" "}
    </section>
  );
}
