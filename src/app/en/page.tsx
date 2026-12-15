import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import Github from "@/components/sections/Github";
import Education from "@/components/sections/Education";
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
        <Github />
        <Education />
      </main>
      <Footer />
    </div>
  );
}
