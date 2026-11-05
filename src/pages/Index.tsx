import { useState, useEffect, Suspense } from "react";
import { lazyWithRetry as lazy, prefetch } from "@/lib/lazyWithRetry";
const Skills = lazy(() => import("@/components/Skills"));
const Projects = lazy(() => import("@/components/Projects"));
const DesignsEntrance = lazy(() => import("@/components/DesignsEntrance"));
const BookEntrance = lazy(() => import("@/components/BookEntrance"));
const Store = lazy(() => import("@/components/Store"));
const Videos = lazy(() => import("@/components/Videos"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));
import Navigation from "@/components/Navigation";
import Showreel from "@/components/Showreel";
import Intro from "@/components/Intro";
import About from "@/components/About";
import ChapterDivider from "@/components/ChapterDivider";

const Index = () => {
  const [introDone, setIntroDone] = useState(() => window.location.hash !== "");

  // Warm up the lazy sections while the visitor is still reading the top
  // of the page, so reaching them never waits on a network fetch.
  useEffect(() => {
    const warm = () => {
      prefetch(() => import("@/components/Skills"));
      prefetch(() => import("@/components/Projects"));
      prefetch(() => import("@/components/DesignsEntrance"));
      prefetch(() => import("@/components/BookEntrance"));
      prefetch(() => import("@/components/Videos"));
      prefetch(() => import("@/components/Contact"));
      prefetch(() => import("@/components/Footer"));
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(warm, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(warm, 1800);
    return () => window.clearTimeout(timer);
  }, []);


  return (
    <div className="relative">
      {!introDone && <Intro onComplete={() => setIntroDone(true)} />}
      <Navigation />

      {/* Prologue */}
      <Showreel />

      {/* Chapter 1: The Origin */}
      <ChapterDivider chapter={1} title="The Origin" subtitle="Where curiosity began..." />
      <About />

      <Suspense fallback={<div className="min-h-screen" />}>
      {/* Chapter 2: The Arsenal */}
      <ChapterDivider chapter={2} title="The Arsenal" subtitle="Skills in progress" />
      <Skills />

      {/* Chapter 3: The Lab */}
      <ChapterDivider chapter={3} title="The Lab" subtitle="Experiments, prototypes, and lessons" />
      <Projects />
       <DesignsEntrance />
       <BookEntrance />
       <Store />

      {/* Chapter 4: The Screenings */}
      <ChapterDivider chapter={4} title="The Screenings" subtitle="Work in motion" />
      <Videos />

      {/* Epilogue */}
      <ChapterDivider chapter={5} title="Connect" subtitle="Let's write the next chapter together" />
      <Contact />
      <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
