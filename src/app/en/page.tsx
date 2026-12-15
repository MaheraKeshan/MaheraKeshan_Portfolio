import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import AiToolkit from "@/components/sections/AiToolkit";
import Github from "@/components/sections/Github";
import Achievements from "@/components/sections/Achievements";
import Education from "@/components/sections/Education";
import Strengths from "@/components/sections/Strengths";
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans transition-colors duration-300 relative">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" className="relative">
        <Hero />
        <Projects />
        <About />
        <Stats />
        <Services />
        <Skills />
        <AiToolkit />
        <Github />
        <Achievements />
        <Education />
        <Strengths />
      </main>
      <Footer />
    </div>
  );
}
