import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingAIAssistant } from "@/components/FloatingAIAssistant";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { OpenSourceSpotlight } from "@/components/sections/OpenSourceSpotlight";
import { AILab } from "@/components/sections/AILab";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <OpenSourceSpotlight />
        <AILab />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <FloatingAIAssistant />
    </>
  );
}
