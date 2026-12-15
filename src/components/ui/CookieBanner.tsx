"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "cookie-consent";
type Consent = "all" | "essential";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const save = (value: Consent) => {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  const ghost =
    "px-4 min-h-[44px] py-2.5 rounded-full text-xs md:text-sm font-semibold text-foreground bg-foreground/5 border border-border hover:bg-foreground/10 transition-colors";

  return (
    <div
      className="fixed bottom-[max(5.75rem,env(safe-area-inset-bottom))] sm:bottom-4 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] max-w-3xl px-1 print:hidden"
      role="dialog"
      aria-live="polite"
      aria-label="We value your privacy"
    >
      <div className="relative bg-card-bg-soft backdrop-blur-2xl border border-border shadow-2xl rounded-3xl p-5 md:p-6 overflow-hidden">
        <div className="absolute -top-12 -left-12 w-40 h-40 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="w-11 h-11 shrink-0 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                <path d="M8.5 8.5v.01" />
                <path d="M16 15.5v.01" />
                <path d="M12 12v.01" />
                <path d="M11 17v.01" />
                <path d="M7 14v.01" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-base md:text-lg font-bold text-foreground">
                We value your privacy
              </p>
              <p className="text-sm text-muted leading-relaxed mt-1">
                This website uses cookies and similar storage to keep things
                working, to remember your preferences, and — with your consent —
                to collect anonymous visit statistics.{" "}
                <Link
                  className="text-primary hover:text-primary/80 underline underline-offset-2 font-semibold"
                  href="/en/cookie-policy"
                >
                  Read our Cookie Policy
                </Link>
                .
              </p>
              {customizing && (
                <label className="mt-3 flex items-center gap-2 text-sm text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                  />
                  Allow anonymous visit statistics
                </label>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap md:flex-nowrap">
            {customizing ? (
              <button
                type="button"
                className={ghost}
                onClick={() => save(analytics ? "all" : "essential")}
              >
                Save choices
              </button>
            ) : (
              <button
                type="button"
                className={`${ghost} flex items-center gap-1.5`}
                onClick={() => setCustomizing(true)}
              >
                Customize
              </button>
            )}
            <button
              type="button"
              className={ghost}
              onClick={() => save("essential")}
            >
              Reject
            </button>
            <button
              type="button"
              className="px-4 min-h-[44px] py-2.5 rounded-full text-xs md:text-sm font-bold text-primary-foreground bg-primary hover:bg-primary/90 transition-colors"
              onClick={() => save("all")}
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
