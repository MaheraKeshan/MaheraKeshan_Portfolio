import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import AiModels from "@/components/sections/AiModels";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import Github from "@/components/sections/Github";
import Certifications from "@/components/sections/Certifications";
import Testimonials from "@/components/sections/Testimonials";
import Footer from "@/components/sections/Footer";
import CookieBanner from "@/components/ui/CookieBanner";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function HomePage() {
  return (
    <>
      <div className="min-h-screen bg-background text-foreground font-sans transition-colors duration-300 relative">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="relative">
          <Hero />
          <Projects />
          <AiModels />
          <About />
          <Stats />
          <Services />
          <Skills />
          <Github />
          <Certifications />
          <Testimonials />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
      <CookieBanner />
    </>
  );
}
