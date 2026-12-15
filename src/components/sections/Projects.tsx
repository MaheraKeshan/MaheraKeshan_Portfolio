import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="project-showcase scroll-mt-28 py-20 md:py-28 relative z-10"
    >
      {" "}
      <div className="portfolio-container">
        {" "}
        <div className="project-showcase-head">
          {" "}
          <div className="portfolio-section-heading portfolio-section-heading--flush project-showcase-heading">
            {" "}
            <span className="portfolio-eyebrow">Selected work</span>{" "}
            <h2 className="portfolio-section-title">
              {" "}
              A selection of my software work that I am proud of{" "}
            </h2>{" "}
            <p className="portfolio-section-description">
              {" "}
              From a MERN e-commerce platform to an AI banking assistant — each
              built with equal attention to utility, scale, and feel.{" "}
            </p>{" "}
          </div>{" "}
          <span className="inline-block" tabIndex={0}>
            <a
              className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary touch-manipulation select-none active:scale-[0.97] bg-foreground/5 text-foreground border border-border hover:border-border-strong hover:bg-foreground/10 shrink-0"
              href="https://github.com/MaheraKeshan?tab=repositories"
              target="_blank"
              rel="noreferrer"
            >
              All Repos on GitHub
              <span
                className="inline-flex shrink-0 transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              >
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
                  className="lucide lucide-arrow-right"
                  aria-hidden="true"
                >
                  {" "}
                  <path d="M5 12h14"></path> <path d="m12 5 7 7-7 7"></path>
                </svg>
              </span>
            </a>
          </span>{" "}
        </div>{" "}
        <div id="project-list" className="project-showcase-grid">
          {" "}
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
