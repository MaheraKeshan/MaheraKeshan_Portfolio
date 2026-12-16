import CountUp from "@/components/ui/CountUp";
import { Reveal, Stagger } from "@/components/anim";
import { site } from "@/data/site";
import type { Dict } from "@/data/i18n";

const STATS = {
  projects: 14,
  technologies: 25,
  algorithms: 9,
  years: new Date().getFullYear() - site.careerStart,
};

export default function Stats({ dict }: { dict: Dict }) {
  return (
    <section
      aria-label={dict.stats.aria}
      className="home-stats-section py-10 md:py-14 border-y border-border"
    >
      {" "}
      <div className="portfolio-container">
        {" "}
        <Stagger>
          <Reveal>
            <div
              className="grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-2xl overflow-hidden"
              role="list"
            >
          {" "}
          <div
            className="group flex flex-col gap-3 px-5 py-6 min-[400px]:px-6 min-[400px]:py-8 md:px-10 bg-background transition-colors duration-500 hover:bg-card-bg-soft"
            role="listitem"
          >
            {" "}
            <span
              className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500"
              tabIndex={0}
            >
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
                className="lucide lucide-layers"
                aria-hidden="true"
              >
                {" "}
                <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path>{" "}
                <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path>{" "}
                <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path>
              </svg>
            </span>
            <span className="text-3xl min-[400px]:text-4xl md:text-5xl font-bold text-foreground tabular-nums tracking-tight">
              <CountUp to={STATS.projects} />
              <span className="text-primary">+</span>
            </span>
            <span className="text-sm text-muted group-hover:text-foreground transition-colors duration-500">
              {dict.stats.projects.label}
            </span>
            <span className="text-xs leading-relaxed text-muted-soft">
              {dict.stats.projects.caption}
            </span>{" "}
          </div>{" "}
          <div
            className="group flex flex-col gap-3 px-5 py-6 min-[400px]:px-6 min-[400px]:py-8 md:px-10 bg-background transition-colors duration-500 hover:bg-card-bg-soft"
            role="listitem"
          >
            {" "}
            <span
              className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500"
              tabIndex={0}
            >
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
                className="lucide lucide-award"
                aria-hidden="true"
              >
                {" "}
                <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>{" "}
                <circle cx="12" cy="8" r="6"></circle>
              </svg>
            </span>
            <span className="text-3xl min-[400px]:text-4xl md:text-5xl font-bold text-foreground tabular-nums tracking-tight">
              <CountUp to={STATS.technologies} />
              <span className="text-primary">+</span>
            </span>
            <span className="text-sm text-muted group-hover:text-foreground transition-colors duration-500">
              {dict.stats.technologies.label}
            </span>
            <span className="text-xs leading-relaxed text-muted-soft">
              {dict.stats.technologies.caption}
            </span>{" "}
          </div>{" "}
          <div
            className="group flex flex-col gap-3 px-5 py-6 min-[400px]:px-6 min-[400px]:py-8 md:px-10 bg-background transition-colors duration-500 hover:bg-card-bg-soft"
            role="listitem"
          >
            {" "}
            <span
              className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500"
              tabIndex={0}
            >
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
                className="lucide lucide-badge"
                aria-hidden="true"
              >
                {" "}
                <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path>
              </svg>
            </span>
            <span className="text-3xl min-[400px]:text-4xl md:text-5xl font-bold text-foreground tabular-nums tracking-tight">
              <CountUp to={STATS.algorithms} />
              <span className="text-primary">+</span>
            </span>
            <span className="text-sm text-muted group-hover:text-foreground transition-colors duration-500">
              {dict.stats.algorithms.label}
            </span>
            <span className="text-xs leading-relaxed text-muted-soft">
              {dict.stats.algorithms.caption}
            </span>{" "}
          </div>{" "}
          <div
            className="group flex flex-col gap-3 px-5 py-6 min-[400px]:px-6 min-[400px]:py-8 md:px-10 bg-background transition-colors duration-500 hover:bg-card-bg-soft"
            role="listitem"
          >
            {" "}
            <span
              className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500"
              tabIndex={0}
            >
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
                className="lucide lucide-calendar"
                aria-hidden="true"
              >
                {" "}
                <path d="M8 2v4"></path> <path d="M16 2v4"></path>{" "}
                <rect width="18" height="18" x="3" y="4" rx="2"></rect>{" "}
                <path d="M3 10h18"></path>
              </svg>
            </span>
            <span className="text-3xl min-[400px]:text-4xl md:text-5xl font-bold text-foreground tabular-nums tracking-tight">
              <CountUp to={STATS.years} />
              <span className="text-primary">+</span>
            </span>
            <span className="text-sm text-muted group-hover:text-foreground transition-colors duration-500">
              {dict.stats.years.label}
            </span>
            <span className="text-xs leading-relaxed text-muted-soft">
              {dict.stats.years.caption}
            </span>{" "}
          </div>{" "}
        </div>
          </Reveal>
        </Stagger>{" "}
      </div>{" "}
    </section>
  );
}
