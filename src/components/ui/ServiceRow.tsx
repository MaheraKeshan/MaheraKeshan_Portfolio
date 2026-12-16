import type { Service, ServiceIcon } from "@/data/services";

const ICONS: Record<ServiceIcon, React.ReactNode> = {
  globe: (
    <>
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
      <path d="M2 12h20"></path>
    </>
  ),
  smartphone: (
    <>
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect>
      <path d="M12 18h.01"></path>
    </>
  ),
  bot: (
    <>
      <path d="M12 8V4H8"></path>
      <rect width="16" height="12" x="4" y="8" rx="2"></rect>
      <path d="M2 14h2"></path>
      <path d="M20 14h2"></path>
      <path d="M15 13v2"></path>
      <path d="M9 13v2"></path>
    </>
  ),
  "monitor-smartphone": (
    <>
      <path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"></path>
      <path d="M10 19v-3.96 3.15"></path>
      <path d="M7 19h5"></path>
      <rect width="6" height="10" x="16" y="12" rx="2"></rect>
    </>
  ),
};

export default function ServiceRow({
  service: s,
  index,
  contactLabel,
}: {
  service: Service;
  index: number;
  contactLabel: string;
}) {
  return (
    <div>
      <a
        href="#contact"
        className="service-row group"
        aria-label={`${s.title} — ${contactLabel}`}
      >
        <span className="service-numeral" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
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
              {ICONS[s.icon]}
            </svg>
            <h3 className="service-title">{s.title}</h3>
          </span>
          <p className="service-desc">{s.description}</p>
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
  );
}
