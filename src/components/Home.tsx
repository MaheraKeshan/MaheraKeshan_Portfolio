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
import type { Dict, Locale } from "@/data/i18n";

export default function Home({
  dict,
  locale,
}: {
  dict: Dict;
  locale: Locale;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans transition-colors duration-300 relative">
      <a href="#main" className="skip-link">
        {dict.nav.skip}
      </a>
      <Header dict={dict} locale={locale} />
      <main id="main" className="relative">
        <Hero dict={dict} />
        <Projects dict={dict} />
        <About dict={dict} />
        <Stats dict={dict} />
        <Services dict={dict} />
        <Skills dict={dict} />
        <AiToolkit dict={dict} />
        <Github dict={dict} />
        <Achievements dict={dict} />
        <Education dict={dict} />
        <Strengths dict={dict} />
      </main>
      <Footer dict={dict} locale={locale} />
    </div>
  );
}
