const ICONS: Record<string, React.ReactNode> = {
  award: (
    <>
      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
      <circle cx="12" cy="8" r="6"></circle>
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
  layers: (
    <>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path>
      <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path>
      <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path>
    </>
  ),
  shield: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
      <path d="m9 12 2 2 4-4"></path>
    </>
  ),
  cap: (
    <>
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path>
      <path d="M22 10v6"></path>
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
      <path d="M2 12h20"></path>
    </>
  ),
};

type Achievement = {
  icon: keyof typeof ICONS;
  title: string;
  desc: string;
  href: string;
  external: boolean;
};

const achievements: Achievement[] = [
  {
    icon: "award",
    title: "Final Year Project — Re-Source",
    desc: "A multi-tenant AI-powered B2B SaaS marketplace built on the MERN stack, validated through stakeholder surveys with Sri Lankan manufacturing businesses and backed by 6 test suites.",
    href: "https://github.com/MaheraKeshan/Re-Source-AI-Powered-B2B-SaaS-Marketplace-Frontend-",
    external: true,
  },
  {
    icon: "layers",
    title: "64-Test Suite with CI",
    desc: "The Sampath Food City sales analysis system streams million-row CSV files through Factory, Singleton and Command patterns — proven by a 64-test pytest suite wired into continuous integration.",
    href: "https://github.com/MaheraKeshan/sampath-food-city-sales-analysis",
    external: true,
  },
  {
    icon: "brain",
    title: "NLP Algorithm Analysis",
    desc: "Compared time and space complexity across 8 NLP algorithms before engineering the 18-category intent detection engine behind the Smart Banking Assistant.",
    href: "https://github.com/MaheraKeshan/Smart-Banking-Assistant-AI-Chatbot",
    external: true,
  },
  {
    icon: "shield",
    title: "Security by Default",
    desc: "Role-based access control, password encryption, SQL-injection and XSS input validation, and payment webhook verification across UniManage and The Fashion Store.",
    href: "https://github.com/MaheraKeshan/the-fashion-store",
    external: true,
  },
  {
    icon: "globe",
    title: "Multilingual Platform Delivery",
    desc: "FloodReady serves English, Sinhala and Tamil with moderated, audit-logged community reporting — built with MERN, TypeScript and Leaflet.",
    href: "https://github.com/MaheraKeshan/FloodReady---Community-disaster-reporting",
    external: true,
  },
  {
    icon: "cap",
    title: "Second Class Upper Division",
    desc: "BSc (Hons) Software Engineering (Top-Up) at London Metropolitan University — graduated Sep 2026, after a Pearson BTEC Level 5 HND in Computing.",
    href: "/en/cv",
    external: false,
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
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
              <span className="portfolio-eyebrow">
                Coursework & Achievements
              </span>{" "}
              <h2 className="portfolio-section-title">
                {" "}
                Standout work from my degree{" "}
              </h2>
            </div>{" "}
          </div>{" "}
          <div className="services-ledger" role="list">
            {achievements.map((a, i) => (
              <div key={a.title} role="listitem">
                <a
                  href={a.href}
                  {...(a.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="service-row group"
                  aria-label={`${a.title} — open`}
                >
                  <span className="service-numeral" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="service-body">
                    <span className="service-title-row">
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
                        className="service-icon"
                        aria-hidden="true"
                      >
                        {ICONS[a.icon]}
                      </svg>
                      <h3 className="service-title">{a.title}</h3>
                    </span>
                    <p className="service-desc">{a.desc}</p>
                  </span>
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
                    className="service-arrow"
                    aria-hidden="true"
                  >
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
