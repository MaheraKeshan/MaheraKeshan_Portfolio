"use client";

import { useEffect, useState } from "react";
import { api } from "@/data/site";

type Status = "available" | "busy" | "away" | "offline" | "unknown";

const LABELS: Record<Status, string> = {
  available: "Available for work",
  busy: "Limited availability",
  away: "Away right now",
  offline: "Currently unavailable",
  unknown: "Availability unavailable",
};

/** Live "available for work" pill. Reads a small public status API; falls back to "unknown". */
export default function AvailabilityBadge() {
  const [status, setStatus] = useState<Status | "loading">("loading");

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(api.status, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: { status?: string }) => {
        const s = d.status as Status;
        setStatus(s in LABELS ? s : "unknown");
      })
      .catch(() => !ctrl.signal.aborted && setStatus("unknown"));
    return () => ctrl.abort();
  }, []);

  return (
    <span className="availability-inline">
      <span
        aria-hidden="true"
        data-status={status === "loading" ? "unknown" : status}
        className="availability-dot"
      />
      {status === "loading" ? (
        <span
          role="presentation"
          className="availability-skeleton availability-skeleton-text"
        >
          <span className="sr-only">Loading availability</span>
        </span>
      ) : (
        <span>{LABELS[status]}</span>
      )}
    </span>
  );
}
