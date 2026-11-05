import { useState, Suspense } from "react";
import { lazyWithRetry as lazy } from "@/lib/lazyWithRetry";
import Intro from "@/components/Intro";
import SiteNav from "@/components/site/SiteNav";
import SiteHero from "@/components/site/SiteHero";
const SiteWork = lazy(() => import("@/components/site/SiteWork"));
const SiteSkills = lazy(() => import("@/components/site/SiteSkills"));
const DesignsEntrance = lazy(() => import("@/components/DesignsEntrance"));
const BookEntrance = lazy(() => import("@/components/BookEntrance"));
const Store = lazy(() => import("@/components/Store"));
const Videos = lazy(() => import("@/components/Videos"));
const SiteContact = lazy(() => import("@/components/site/SiteContact"));

const Index = () => {
  const [introDone, setIntroDone] = useState(() => window.location.hash !== "");
  return (
    <div className="relative bg-reel-paper">
      {!introDone && <Intro onComplete={() => setIntroDone(true)} />}
      <SiteNav />
      <SiteHero />
      <Suspense fallback={<div className="min-h-screen" />}>
        <SiteWork />
        <SiteSkills />
        <DesignsEntrance />
        <BookEntrance />
        <Store />
        <div id="videos" className="scroll-mt-14"><Videos /></div>
        <SiteContact />
      </Suspense>
    </div>
  );
};

export default Index;
