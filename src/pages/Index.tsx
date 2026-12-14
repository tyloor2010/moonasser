import { Suspense } from "react";
import { lazyWithRetry as lazy } from "@/lib/lazyWithRetry";
import SiteHero from "@/components/site/SiteHero";
const SiteMAStudio = lazy(() => import("@/components/site/SiteMAStudio"));
const SiteVisionTrack = lazy(() => import("@/components/site/SiteVisionTrack"));
const SiteWork = lazy(() => import("@/components/site/SiteWork"));
const SiteSkills = lazy(() => import("@/components/site/SiteSkills"));
const SiteApparel = lazy(() => import("@/components/site/SiteApparel"));
const SiteCertificates = lazy(
  () => import("@/components/site/SiteCertificates"),
);
const DesignsEntrance = lazy(() => import("@/components/DesignsEntrance"));
const BookEntrance = lazy(() => import("@/components/BookEntrance"));
const Videos = lazy(() => import("@/components/Videos"));
const SiteContact = lazy(() => import("@/components/site/SiteContact"));

const Index = () => {
  return (
    <div className="relative bg-reel-paper">
      <SiteHero />
      <Suspense fallback={<div className="min-h-screen" />}>
        <SiteWork />
        <SiteMAStudio />
        <SiteSkills />
        <SiteApparel />
        <SiteVisionTrack />
        <SiteCertificates />
        <div className="side-by-side grid lg:grid-cols-2">
          <DesignsEntrance />
          <BookEntrance />
        </div>
        <div className="scroll-mt-14">
          <Videos />
        </div>
        <SiteContact />
      </Suspense>
    </div>
  );
};

export default Index;
