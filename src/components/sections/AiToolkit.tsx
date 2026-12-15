const BRAIN_ICON = (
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
);

const LAYERS_ICON = (
  <>
    <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path>
    <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path>
    <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path>
  </>
);

const BOT_ICON = (
  <>
    <path d="M12 8V4H8"></path>
    <rect width="16" height="12" x="4" y="8" rx="2"></rect>
    <path d="M2 14h2"></path>
    <path d="M20 14h2"></path>
    <path d="M15 13v2"></path>
    <path d="M9 13v2"></path>
  </>
);

const SPARKLES_ICON = (
  <>
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
    <path d="M20 3v4"></path>
    <path d="M22 5h-4"></path>
    <path d="M4 17v2"></path>
    <path d="M5 18H3"></path>
  </>
);

const toolkit = [
  {
    icon: BRAIN_ICON,
    title: "Intent Detection Engine",
    desc: "18 banking intent categories with synonym expansion and confidence scoring — powering context-aware conversations across 5 banking domains.",
  },
  {
    icon: LAYERS_ICON,
    title: "9-Algorithm NLP Pipeline",
    desc: "Tokenization, stemming, normalization, intent detection and self-learning — each algorithm evaluated with time and space complexity analysis.",
  },
  {
    icon: BOT_ICON,
    title: "Self-Learning Teach Mode",
    desc: "Taught answers persist in a SQLite-backed knowledge base, so the assistant keeps learning from users long after deployment.",
  },
  {
    icon: SPARKLES_ICON,
    title: "LangChain & Hugging Face",
    desc: "AI-driven product features in production-shaped apps — semantic matchmaking and chatbot-assisted negotiation in the Re-Source marketplace.",
  },
];

export default function AiToolkit() {
  return (
    <section
      id="ai-toolkit"
      aria-label="AI and NLP toolkit"
      className="home-stats-section py-10 md:py-14 border-y border-border"
    >
      {" "}
      <div className="portfolio-container">
        {" "}
        <div className="portfolio-section-heading mb-8 md:mb-10">
          {" "}
          <span className="portfolio-eyebrow">AI & NLP Toolkit</span>{" "}
          <h2 className="portfolio-section-title">
            {" "}
            How I build AI-powered features{" "}
          </h2>
          {" "}
          <p className="portfolio-section-description">
            {" "}
            The techniques behind my chatbots and AI marketplaces — from intent
            detection to self-learning.{" "}
          </p>{" "}
        </div>
        <div
          className="grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-2xl overflow-hidden"
          role="list"
        >
          {toolkit.map((t) => (
            <div
              key={t.title}
              className="group flex flex-col gap-3 px-5 py-6 min-[400px]:px-6 min-[400px]:py-8 md:px-10 bg-background transition-colors duration-500 hover:bg-card-bg-soft"
              role="listitem"
            >
              {" "}
              <span className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {t.icon}
                </svg>
              </span>
              <span className="text-lg md:text-xl font-bold text-foreground">
                {t.title}
              </span>
              <span className="text-sm leading-relaxed text-muted">
                {t.desc}
              </span>{" "}
            </div>
          ))}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
