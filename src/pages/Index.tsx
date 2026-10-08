import { useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import About from "@/components/About";
import ChapterDivider from "@/components/ChapterDivider";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Videos from "@/components/Videos";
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
      <ChapterDivider chapter={1} title="The Origin" subtitle="Where curiosity began..." />
      <About />

      {/* Chapter 2: The Arsenal */}
      <ChapterDivider chapter={2} title="The Arsenal" subtitle="Skills in progress" />
      <Skills />

      {/* Chapter 3: The Lab */}
      <ChapterDivider chapter={3} title="The Lab" subtitle="Experiments, prototypes, and lessons" />
      <Projects />

      {/* Chapter 4: The Screenings */}
      <ChapterDivider chapter={4} title="The Screenings" subtitle="Work in motion" />
      <Videos />

      {/* Epilogue */}
      <ChapterDivider chapter={5} title="Connect" subtitle="Let's write the next chapter together" />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
