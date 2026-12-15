export default function About() {
  return (
    <section
      id="about"
      className="about-section scroll-mt-28 border-y border-border"
    >
      {" "}
      <div className="portfolio-container about-layout">
        {" "}
        <div className="about-identity">
          {" "}
          <span className="portfolio-eyebrow">About</span>{" "}
          <h2 className="about-name">Mahera Keshan</h2>{" "}
          <p className="about-role">
            Software Engineering Graduate · Full-Stack Developer
          </p>{" "}
        </div>{" "}
        <div className="about-content">
          {" "}
          <p className="about-lead">
            {" "}
            BSc (Hons) Software Engineering graduate (London Metropolitan
            University) who builds and tests MERN, Next.js and ASP.NET MVC
            applications — featuring RESTful APIs, role-based access control,
            real-time messaging and AI-powered features using LangChain and the
            Hugging Face API.{" "}
          </p>{" "}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            {[
              "Fast Learner",
              "Problem Solving",
              "Team Collaboration",
              "Stakeholder Communication",
              "Fluent in English & Sinhala",
            ].map((attr) => (
              <span
                key={attr}
                className="inline-flex items-center rounded-full border border-border bg-card-bg-soft px-3.5 py-1.5 text-xs font-medium text-foreground"
              >
                {attr}
              </span>
            ))}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
