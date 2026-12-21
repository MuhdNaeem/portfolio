import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { BuildCycle } from "@/components/sections/BuildCycle";
import { Contact } from "@/components/sections/Contact";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { MetricsStrip } from "@/components/sections/MetricsStrip";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Testimonials } from "@/components/sections/Testimonials";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <MetricsStrip />
      <About />
      <BuildCycle />
      <Projects />
      <Experience />
      <Skills />
      <Testimonials />
      <Education />
      <Achievements />
      <CtaBanner />
      <Contact />
    </div>
  );
}
