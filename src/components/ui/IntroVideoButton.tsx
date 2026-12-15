"use client";

import { useEffect, useState } from "react";

const VIDEO_ID = "1Vp7ZJPd3DY";
const TITLE = "From Idea to Impact | Web, Mobile & AI Solutions";

/** "Watch intro" pill on the hero card + a lightweight YouTube modal (loaded only when opened). */
export default function IntroVideoButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Watch intro — ${TITLE}`}
        onClick={() => setOpen(true)}
        className="group absolute inset-x-3.5 bottom-3.5 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/65 px-3.5 py-2.5 text-start text-white backdrop-blur-md transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-h-[56px]"
      >
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:scale-105"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ms-0.5"
            aria-hidden="true"
          >
            <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
          </svg>
        </span>
        <span className="min-w-0 grow">
          <span className="block truncate text-sm font-bold">Watch intro</span>
          <span className="hero-video-hint block truncate text-xs text-white/75">
            Showreel · plays with sound
          </span>
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Featured video player"
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            background: "rgba(0,0,0,.8)",
            display: "grid",
            placeItems: "center",
            padding: "1rem",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ width: "min(960px,100%)" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                color: "#fff",
                marginBottom: ".5rem",
                gap: "1rem",
              }}
            >
              <strong style={{ fontSize: ".95rem" }}>{TITLE}</strong>
              <span
                style={{
                  display: "flex",
                  gap: "1rem",
                  fontSize: ".85rem",
                  flexShrink: 0,
                }}
              >
                <a
                  href={`https://www.youtube.com/watch?v=${VIDEO_ID}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#fff", textDecoration: "underline" }}
                >
                  Open on YouTube
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close video"
                  style={{ color: "#fff", cursor: "pointer" }}
                >
                  Close
                </button>
              </span>
            </div>
            <div
              style={{
                position: "relative",
                paddingTop: "56.25%",
                borderRadius: 16,
                overflow: "hidden",
                background: "#000",
              }}
            >
              <iframe
                title={TITLE}
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  border: 0,
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
