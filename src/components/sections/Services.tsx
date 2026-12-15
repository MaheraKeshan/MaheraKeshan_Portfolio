import ServiceRow from "@/components/ui/ServiceRow";
import { services } from "@/data/services";

export default function Services() {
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
            <div className="portfolio-section-heading portfolio-section-heading--flush">
              {" "}
              <span className="portfolio-eyebrow">What I Do</span>{" "}
              <h2 className="portfolio-section-title">
                {" "}
                Engineering across the full stack — with AI where it counts{" "}
              </h2>{" "}
            </div>{" "}
          </div>{" "}
          <div className="services-ledger" role="list">
            {" "}
            {services.map((service, i) => (
              <ServiceRow key={service.title} service={service} index={i} />
            ))}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
