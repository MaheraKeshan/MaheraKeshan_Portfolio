import Link from "next/link";
import Header from "@/components/sections/Header";
import { site } from "@/data/site";
import type { Dict, Locale } from "@/data/i18n";

export default function CvPage({
  dict,
  locale,
}: {
  dict: Dict;
  locale: Locale;
}) {
  const t = dict.cv;
  return (
    <div className="min-h-screen bg-background text-foreground font-sans transition-colors duration-300 relative">
      <a href="#cv" className="skip-link">
        {dict.nav.skip}
      </a>
      <Header dict={dict} locale={locale} onCv />
      <main id="cv" className="relative">
        <div className="portfolio-container pt-28 pb-16 md:pt-32 md:pb-24">
          <span className="portfolio-eyebrow">{t.label}</span>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mt-3">
            {site.name}
          </h1>
          <p className="text-lg md:text-xl text-muted mt-2">{t.role}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
            <span>{site.location}</span>
            <span aria-hidden="true" className="opacity-50">·</span>
            <a
              href={`mailto:${site.email}`}
              className="hover:text-primary hover:underline underline-offset-4 transition-colors"
            >
              {site.email}
            </a>
            <span aria-hidden="true" className="opacity-50">·</span>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="hover:text-primary hover:underline underline-offset-4 transition-colors"
            >
              {site.phone}
            </a>
            <span aria-hidden="true" className="opacity-50">·</span>
            <a
              href={`https://github.com/${site.github}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary hover:underline underline-offset-4 transition-colors"
            >
              github.com/{site.github}
            </a>
            <span aria-hidden="true" className="opacity-50">·</span>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary hover:underline underline-offset-4 transition-colors"
            >
              linkedin.com/in/mahera-keshan-4611a632b
            </a>
          </div>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-foreground border-b border-border pb-2">
              {t.summary}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted max-w-[75ch]">
              {t.summaryText}
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-foreground border-b border-border pb-2">
              {t.education}
            </h2>
            <div className="mt-6 flex flex-col gap-8">
              {t.educationItems.map((line, i) => (
                <div key={line} className="flex flex-col gap-1">
                  <span className="text-base font-bold text-foreground">
                    {line}
                  </span>
                  <span className="text-sm text-muted">
                    {t.educationInstitutions[i]}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-foreground border-b border-border pb-2">
              {t.technicalSkills}
            </h2>
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-5">
              {t.skillGroups.map((g) => (
                <div key={g.label} className="flex flex-col gap-1">
                  <span className="text-sm font-bold text-foreground">
                    {g.label}
                  </span>
                  <span className="text-sm leading-relaxed text-muted">
                    {g.items}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-foreground border-b border-border pb-2">
              {t.projects}
            </h2>
            <div className="mt-8 flex flex-col gap-10">
              {dict.cv.projectItems.map((p, i) => (
                <div key={p.title} className="flex flex-col gap-2">
                  <span className="text-base font-bold text-foreground">
                    {p.title}{" "}
                    <a
                      href={projectRepos[i]}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary hover:underline underline-offset-4"
                    >
                      {t.githubWord}
                    </a>
                  </span>
                  <span className="text-sm text-muted">{p.meta}</span>
                  <ul className="list-disc ms-5 flex flex-col gap-1.5">
                    {p.bullets.map((b) => (
                      <li key={b} className="text-sm leading-relaxed text-muted">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-foreground border-b border-border pb-2">
              {t.personalAttributes}
            </h2>
            <div className="mt-6 flex flex-col gap-2">
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-bold text-foreground">{t.softSkills}</span>
                {t.softSkillsText}
              </p>
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-bold text-foreground">
                  {t.languages}
                </span>
                {t.languagesText}
              </p>
            </div>
          </section>

          <div className="mt-14">
            <Link
              href={`/${locale}`}
              className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary touch-manipulation select-none active:scale-[0.97] bg-primary text-primary-foreground hover:bg-primary-strong shadow-lg shadow-primary/20"
            >
              {t.backToPortfolio}
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

const projectRepos = [
  "https://github.com/MaheraKeshan/the-fashion-store",
  "https://github.com/MaheraKeshan/Smart-Banking-Assistant-AI-Chatbot",
  "https://github.com/MaheraKeshan/Re-Source-AI-Powered-B2B-SaaS-Marketplace-Frontend-",
  "https://github.com/MaheraKeshan/UniManage-Course-Management-System",
];
