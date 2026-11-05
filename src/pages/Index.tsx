import { Suspense } from "react";
import { lazyWithRetry as lazy } from "@/lib/lazyWithRetry";
import SiteNav from "@/components/site/SiteNav";
import SiteHero from "@/components/site/SiteHero";
import SceneTransition from "@/components/site/SceneTransition";
const SiteWork = lazy(() => import("@/components/site/SiteWork"));
const SiteSkills = lazy(() => import("@/components/site/SiteSkills"));
const DesignsEntrance = lazy(() => import("@/components/DesignsEntrance"));
const BookEntrance = lazy(() => import("@/components/BookEntrance"));
const Store = lazy(() => import("@/components/Store"));
const Videos = lazy(() => import("@/components/Videos"));
const SiteContact = lazy(() => import("@/components/site/SiteContact"));

const Index = () => {
  return (
    <div className="relative bg-reel-paper">
      <SiteNav />
      <SiteHero />
      <Suspense fallback={<div className="min-h-screen" />}>
        <SiteWork />
        <SceneTransition word="skills" kicker="what I bring to the table" tone="ink" />
        <SiteSkills />
        <SceneTransition word="designs" kicker="things I made look good" tone="yellow" />
        <DesignsEntrance />
        <SceneTransition word="my book" kicker="written by me" tone="red" />
        <BookEntrance />
        <SceneTransition word="store" kicker="handmade by me" tone="yellow" />
        <Store />
        <SceneTransition word="videos" kicker="motion that moves" tone="ink" />
        <div id="videos" className="scroll-mt-14"><Videos /></div>
        <SceneTransition word="let's talk" kicker="so… what are we building?" tone="red" />
        <SiteContact />
      </Suspense>
    </div>
  );
};

export default Index;
