import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import {
  sampleProjects,
  sampleSkills,
  sampleExperience,
  sampleEducation,
  sampleCertifications,
} from "@/lib/data";

export default function Home() {
  return (
    <div className="min-h-screen text-[var(--foreground)] overflow-x-hidden">
      <AnimatedBackground />
      <Header />
      <main className="relative">
        <Hero />
        <About />
        <Education education={sampleEducation} />
        <Skills skills={sampleSkills} />
        <Projects projects={sampleProjects} />
        <Experience experience={sampleExperience} />
        <Certifications certifications={sampleCertifications} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
