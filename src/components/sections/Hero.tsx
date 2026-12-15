import AvailabilityBadge from "@/components/ui/AvailabilityBadge";
import IntroVideoButton from "@/components/ui/IntroVideoButton";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[86svh] flex flex-col justify-center overflow-hidden">
      {" "}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -start-40 size-[30rem] rounded-full bg-primary/10 blur-[130px]"
      ></div>{" "}
      <div className="portfolio-container relative z-10 w-full pt-28 pb-14 md:pt-32 md:pb-20">
        {" "}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] gap-10 lg:gap-14 items-center">
          {" "}
          <div className="flex min-w-0 flex-col gap-6">
            {" "}
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
              {" "}
              <span className="inline-flex items-center rounded-full border border-border bg-card-bg-soft px-3.5 py-1.5 text-xs font-medium text-foreground">
                <AvailabilityBadge />
              </span>
              <span className="text-xs font-medium text-muted">
                Independent developer / Cairo
              </span>{" "}
            </div>{" "}
            <h1 className="portfolio-hero-title text-foreground">
              {" "}
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block">I build systems</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <span className="block">people remember.</span>
              </span>{" "}
            </h1>{" "}
            <p className="text-base md:text-lg text-muted leading-relaxed max-w-[50ch]">
              {" "}
              Turning ideas into useful products with clean code, great design,
              and a focus on real impact.{" "}
            </p>{" "}
            <div className="hero-ctas flex flex-wrap items-center gap-3 sm:gap-4">
              {" "}
              <span className="inline-block" tabIndex={0}>
                <a
                  className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary touch-manipulation select-none active:scale-[0.97] bg-primary text-primary-foreground hover:bg-primary-strong shadow-lg shadow-primary/20"
                  target="_blank"
                  rel="noreferrer"
                  href="https://cal.com/abdullah-ahmed-ssjoni"
                >
                  Book a call
                  <span
                    className="inline-flex shrink-0 transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <span className="inline-flex items-center gap-1">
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
                        className="lucide lucide-calendar-clock"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="M16 14v2.2l1.6 1"></path>{" "}
                        <path d="M16 2v4"></path>{" "}
                        <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"></path>{" "}
                        <path d="M3 10h5"></path> <path d="M8 2v4"></path>{" "}
                        <circle cx="16" cy="16" r="6"></circle>
                      </svg>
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
                        className="lucide lucide-chevron-right rtl:rotate-180"
                        aria-hidden="true"
                      >
                        {" "}
                        <path d="m9 18 6-6-6-6"></path>
                      </svg>
                    </span>
                  </span>
                </a>
              </span>
              <span className="inline-block" tabIndex={0}>
                <a
                  className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary touch-manipulation select-none active:scale-[0.97] bg-foreground/5 text-foreground border border-border hover:border-border-strong hover:bg-foreground/10"
                  href="#projects"
                >
                  View Projects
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
                      className="lucide lucide-arrow-up-right"
                      aria-hidden="true"
                    >
                      {" "}
                      <path d="M7 7h10v10"></path> <path d="M7 17 17 7"></path>
                    </svg>
                  </span>
                </a>
              </span>
              <span className="inline-block" tabIndex={0}>
                <Link
                  className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary touch-manipulation select-none active:scale-[0.97] px-0 py-2 text-foreground font-medium portfolio-link ms-1"
                  href="/en/cv/ats"
                >
                  Download CV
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
                      className="lucide lucide-download"
                      aria-hidden="true"
                    >
                      {" "}
                      <path d="M12 15V3"></path>{" "}
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>{" "}
                      <path d="m7 10 5 5 5-5"></path>
                    </svg>
                  </span>
                </Link>
              </span>{" "}
            </div>{" "}
            <div
              aria-label="Core stack"
              className="mt-2 pt-5 border-t border-border/70 flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              {" "}
              <span className="text-xs font-medium text-muted">Core stack</span>
              <span className="flex items-center gap-4">
                <span title="React" className="inline-flex items-center">
                  <img
                    alt="React"
                    loading="lazy"
                    width="22"
                    height="22"
                    decoding="async"
                    data-nimg="1"
                    className="h-[22px] w-[22px] opacity-70 transition duration-300 hover:opacity-100"
                    style={{ color: "transparent" }}
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
                  />
                </span>
                <span title="TypeScript" className="inline-flex items-center">
                  <img
                    alt="TypeScript"
                    loading="lazy"
                    width="22"
                    height="22"
                    decoding="async"
                    data-nimg="1"
                    className="h-[22px] w-[22px] opacity-70 transition duration-300 hover:opacity-100"
                    style={{ color: "transparent" }}
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
                  />
                </span>
                <span title="Next.js" className="inline-flex items-center">
                  <img
                    alt="Next.js"
                    loading="lazy"
                    width="22"
                    height="22"
                    decoding="async"
                    data-nimg="1"
                    className="h-[22px] w-[22px] opacity-70 transition duration-300 hover:opacity-100 stack-item-logo--dark-invert"
                    style={{ color: "transparent" }}
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg"
                  />
                </span>
                <span title="Node.js" className="inline-flex items-center">
                  <img
                    alt="Node.js"
                    loading="lazy"
                    width="22"
                    height="22"
                    decoding="async"
                    data-nimg="1"
                    className="h-[22px] w-[22px] opacity-70 transition duration-300 hover:opacity-100"
                    style={{ color: "transparent" }}
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
                  />
                </span>
                <span title="Docker" className="inline-flex items-center">
                  <img
                    alt="Docker"
                    loading="lazy"
                    width="22"
                    height="22"
                    decoding="async"
                    data-nimg="1"
                    className="h-[22px] w-[22px] opacity-70 transition duration-300 hover:opacity-100"
                    style={{ color: "transparent" }}
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg"
                  />
                </span>
                <span title="Linux" className="inline-flex items-center">
                  <img
                    alt="Linux"
                    loading="lazy"
                    width="22"
                    height="22"
                    decoding="async"
                    data-nimg="1"
                    className="h-[22px] w-[22px] opacity-70 transition duration-300 hover:opacity-100"
                    style={{ color: "transparent" }}
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg"
                  />
                </span>
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div className="relative justify-self-stretch md:justify-self-end w-full max-w-sm md:max-w-none md:w-full lg:w-[24.5rem]">
            {" "}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-border shadow-2xl bg-card-bg">
              {" "}
              <img
                alt="Abdalla Ahmed"
                fetchPriority="high"
                decoding="async"
                data-nimg="fill"
                className="object-cover"
                style={{
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  left: "0",
                  top: "0",
                  right: "0",
                  bottom: "0",
                  color: "transparent",
                }}
                src="https://res.cloudinary.com/dlip0ddrk/image/upload/v1780065697/portfolio/components/f2YU5Sp.jpg"
              />{" "}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
              ></div>{" "}
              <IntroVideoButton />{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
