import { useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import About from "@/components/About";
import ChapterDivider from "@/components/ChapterDivider";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import ModelViewer from "@/components/ModelViewer";
import CryptoDashboard from "@/components/CryptoDashboard";
import GamingAchievements from "@/components/GamingAchievements";
import Timeline from "@/components/Timeline";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="relative">
      {!introDone && <Intro onComplete={() => setIntroDone(true)} />}
      <Navigation />
      
      {/* Prologue */}
      <Hero />
      
      {/* Chapter 1: The Origin */}
      <ChapterDivider chapter={1} title="The Origin" subtitle="Where it all began..." />
      <About />
      
      {/* Chapter 2: The Arsenal */}
      <ChapterDivider chapter={2} title="The Arsenal" subtitle="Tools of the trade" />
      <Skills />
      <Certifications />
      
      {/* Chapter 3: The Creations */}
      <ChapterDivider chapter={3} title="The Creations" subtitle="Projects that tell their own stories" />
      <Projects />
      <ModelViewer />
      
      {/* Chapter 4: The Grind */}
      <ChapterDivider chapter={4} title="The Grind" subtitle="Markets, gaming, and competition" />
      <CryptoDashboard />
      <GamingAchievements />
      
      {/* Chapter 5: The Journey */}
      <ChapterDivider chapter={5} title="The Journey" subtitle="Milestones along the way" />
      <Timeline />
      <Testimonials />
      
      {/* Chapter 6: What's Next */}
      <ChapterDivider chapter={6} title="What's Next" subtitle="The story isn't over yet..." />
      <Pricing />
      <FAQ />
      <Blog />
      
      {/* Epilogue */}
      <ChapterDivider chapter={7} title="Connect" subtitle="Let's write the next chapter together" />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
