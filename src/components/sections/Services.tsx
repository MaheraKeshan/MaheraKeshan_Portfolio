import ServiceRow from "@/components/ui/ServiceRow";
import { Reveal, Stagger } from "@/components/anim";
import { serviceIcons } from "@/data/serviceIcons";
import type { Dict } from "@/data/i18n";

export default function Services({ dict }: { dict: Dict }) {
  return (
    <section
      id="services"
      className="services-section scroll-mt-28 relative z-10"
    >
      {" "}
      <div className="portfolio-container">
        {" "}
        <div className="services-layout">
          {" "}
          <div className="services-intro lg:sticky lg:top-28">
            {" "}
            <Stagger className="portfolio-section-heading portfolio-section-heading--flush">
              {" "}
              <Reveal>
                <span className="portfolio-eyebrow">{dict.services.eyebrow}</span>
              </Reveal>{" "}
              <Reveal>
                <h2 className="portfolio-section-title">
                  {" "}
                  {dict.services.title}{" "}
                </h2>
              </Reveal>{" "}
            </Stagger>{" "}
          </div>{" "}
          <Stagger className="services-ledger" role="list">
            {" "}
            {dict.services.items.map((service, i) => (
              <Reveal key={service.title} role="listitem">
                <ServiceRow
                  service={{ ...service, icon: serviceIcons[i] }}
                  index={i}
                  contactLabel={dict.nav.contact}
                />
              </Reveal>
            ))}
          </Stagger>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
