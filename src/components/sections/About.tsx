import { Reveal, Stagger } from "@/components/anim";
import { site } from "@/data/site";
import type { Dict } from "@/data/i18n";

export default function About({ dict }: { dict: Dict }) {
  return (
    <section
      id="about"
      className="about-section scroll-mt-28 border-y border-border"
    >
      {" "}
      <Stagger className="portfolio-container about-layout">
        {" "}
        <Reveal className="about-identity">
          {" "}
          <span className="portfolio-eyebrow">{dict.about.eyebrow}</span>{" "}
          <h2 className="about-name">{site.name}</h2>{" "}
          <p className="about-role">{dict.about.role}</p>{" "}
        </Reveal>{" "}
        <Reveal className="about-content" delay={0.1}>
          {" "}
          <p className="about-lead">
            {" "}
            {dict.about.lead}{" "}
          </p>{" "}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            {dict.about.attrs.map((attr) => (
              <span
                key={attr}
                className="inline-flex items-center rounded-full border border-border bg-card-bg-soft px-3.5 py-1.5 text-xs font-medium text-foreground"
              >
                {attr}
              </span>
            ))}
          </div>{" "}
        </Reveal>{" "}
      </Stagger>{" "}
    </section>
  );
}
