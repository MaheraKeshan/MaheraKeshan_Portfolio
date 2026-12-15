"use client";

import { useEffect, useMemo, useState } from "react";
import { Reveal, Stagger } from "@/components/anim";
import { api, site } from "@/data/site";
import type { Dict } from "@/data/i18n";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type Payload = { total: Record<string, number>; contributions: Day[] };

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const THIS_YEAR = "last";

/** Group days into Sunday-first week columns (null = padding before the first day). */
function toWeeks(days: Day[]): (Day | null)[][] {
  if (!days.length) return [];
  const padded: (Day | null)[] = Array(
    new Date(days[0].date + "T00:00:00Z").getUTCDay(),
  ).fill(null);
  padded.push(...days);
  const weeks: (Day | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) weeks.push(padded.slice(i, i + 7));
  return weeks;
}

export default function Github({ dict }: { dict: Dict }) {
  const now = new Date().getFullYear();
  const years = [THIS_YEAR, String(now - 1), String(now - 2), String(now - 3)];
  const [year, setYear] = useState(THIS_YEAR);
  const [data, setData] = useState<Payload | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    setData(null);
    setFailed(false);
    const load = async () => {
      try {
        const r = await fetch(`${api.githubContributions}?y=${year}`, {
          signal: ctrl.signal,
        });
        if (!r.ok) throw new Error(String(r.status));
        setData(await r.json());
      } catch {
        if (ctrl.signal.aborted) return;
        // Offline / rate-limited: fall back to the bundled snapshot for the default view.
        if (year === THIS_YEAR) {
          try {
            const r = await fetch("/data/github-contributions.json", {
              signal: ctrl.signal,
            });
            return setData(await r.json());
          } catch {}
        }
        setFailed(true);
      }
    };
    load();
    return () => ctrl.abort();
  }, [year]);

  const weeks = useMemo(() => toWeeks(data?.contributions ?? []), [data]);
  const monthLabels = useMemo(() => {
    const out: { label: string; col: number }[] = [];
    let last = -1;
    weeks.forEach((w, col) => {
      const first = w.find(Boolean);
      if (!first) return;
      const m = new Date(first.date + "T00:00:00Z").getUTCMonth();
      if (m !== last && (col === 0 || w[0] !== null)) {
        // skip a label that would overlap the previous one
        if (!out.length || col - out[out.length - 1].col >= 3)
          out.push({ label: MONTHS[m], col });
        last = m;
      }
    });
    return out;
  }, [weeks]);

  const total = data
    ? year === THIS_YEAR
      ? data.total.lastYear
      : data.total[year]
    : null;

  return (
    <section
      id="github"
      className="gh-section scroll-mt-28 relative z-10 py-16 md:py-24"
    >
      <div className="portfolio-container">
        <Stagger>
          <Reveal>
            <div className="portfolio-section-heading mb-10 md:mb-12">
              <span className="portfolio-eyebrow">{dict.github.eyebrow}</span>
              <h2 className="portfolio-section-title">{dict.github.title}</h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="gh-card">
          <div className="gh-card-head">
            <div className="gh-card-title-group">
              <h3 className="gh-card-title">
                {year === THIS_YEAR
                  ? dict.github.contributionsThisYear
                  : dict.github.contributionsIn.replace("{year}", year)}
              </h3>
              <a
                href={`https://github.com/${site.github}`}
                target="_blank"
                rel="noreferrer"
                aria-label={dict.github.openProfileAria.replace(
                  "{user}",
                  site.github,
                )}
                className="gh-handle"
              >
                <span dir="ltr">@{site.github}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="gh-handle-arrow rtl:-scale-x-100"
                  aria-hidden="true"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
            </div>
            <div className="gh-total-group">
              <span className="gh-total-num">
                {total == null ? "—" : total.toLocaleString("en-US")}
              </span>
              <span className="gh-total-label">{dict.github.contributions}</span>
            </div>
          </div>

          <div className="gh-scroll-wrap">
            <div
              className="gh-grid-shell"
              style={{ "--gh-cols": Math.max(weeks.length, 53) }}
            >
              <div className="gh-months" aria-hidden="true">
                {monthLabels.map((m) => (
                  <span
                    key={m.col}
                    className="gh-month-label"
                    style={{
                      left: `${(m.col / Math.max(weeks.length, 1)) * 100}%`,
                    }}
                  >
                    {m.label}
                  </span>
                ))}
              </div>
              <div
                className="gh-grid"
                role="grid"
                aria-label={dict.github.gridAria}
              >
                {weeks.length === 0 && !failed
                  ? Array.from({ length: 53 }, (_, c) => (
                      <div className="gh-col" role="row" key={c}>
                        {Array.from({ length: 7 }, (_, r) => (
                          <span
                            key={r}
                            className="gh-cell"
                            data-level="0"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    ))
                  : weeks.map((week, c) => (
                      <div className="gh-col" role="row" key={c}>
                        {week.map((d, r) =>
                          d ? (
                            <span
                              key={r}
                              className="gh-cell"
                              data-level={d.level}
                              title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                              aria-hidden="true"
                            />
                          ) : (
                            <span
                              key={r}
                              className="gh-cell"
                              style={{ visibility: "hidden" }}
                              aria-hidden="true"
                            />
                          ),
                        )}
                      </div>
                    ))}
              </div>
            </div>
          </div>
          {failed && (
            <p className="gh-total-label" role="status">
              {dict.github.failed}
            </p>
          )}

          <div className="gh-card-foot">
            <div className="gh-years" role="group" aria-label="GitHub Activity">
              {years.map((y) => (
                <button
                  key={y}
                  type="button"
                  aria-pressed={year === y}
                  className={
                    year === y ? "gh-year-btn is-active" : "gh-year-btn"
                  }
                  onClick={() => setYear(y)}
                >
                  {y === THIS_YEAR ? dict.github.thisYear : y}
                </button>
              ))}
            </div>
            <div className="gh-foot-right">
              <div className="gh-legend" aria-hidden="true">
                <span className="gh-legend-label">{dict.github.less}</span>
                {[0, 1, 2, 3, 4].map((l) => (
                  <span key={l} className="gh-legend-sq" data-level={l} />
                ))}
                <span className="gh-legend-label">{dict.github.more}</span>
              </div>
            </div>
          </div>
        </div>
          </Reveal>
        </Stagger>
      </div>
    </section>
  );
}
