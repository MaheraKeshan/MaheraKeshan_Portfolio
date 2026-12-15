import { site } from "@/data/site";

export default function WhatsAppButton() {
  return (
    <a
      id="whatsapp-popup-toggle"
      href={site.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] end-4 sm:end-6 z-[9999] flex h-13 w-13 min-h-[52px] min-w-[52px] items-center justify-center rounded-full text-white cursor-pointer"
      style={{
        background:
          "linear-gradient(135deg, rgb(235, 94, 36) 0%, rgb(212, 70, 15) 100%)",
        boxShadow:
          "rgba(226, 83, 25, 0.45) 0px 12px 32px -6px, rgba(0, 0, 0, 0.4) 0px 8px 20px -6px",
      }}
    >
      <span
        aria-hidden="true"
        className="absolute -top-0.5 -end-0.5 flex h-3.5 w-3.5 items-center justify-center"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-65" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-success ring-2 ring-background" />
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-7 h-7"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.12 1.01-2.41c.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .9 2.15.07.15.12.32.02.51-.1.19-.15.31-.3.48-.14.17-.31.38-.44.51-.14.14-.3.3-.13.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.45.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
      </svg>
    </a>
  );
}
