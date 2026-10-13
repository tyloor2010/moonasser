import d1 from "@/assets/designs/design-1.webp.asset.json";
import d2 from "@/assets/designs/design-2.webp.asset.json";
import d3 from "@/assets/designs/design-3.webp.asset.json";
import d4 from "@/assets/designs/design-4.webp.asset.json";
import d5 from "@/assets/designs/design-5.webp.asset.json";
import d6 from "@/assets/designs/design-6.webp.asset.json";
import d7 from "@/assets/designs/design-7.webp.asset.json";
import d8 from "@/assets/designs/design-8.webp.asset.json";
import d9 from "@/assets/designs/design-9.webp.asset.json";
import d10 from "@/assets/designs/design-10.webp.asset.json";
import d11 from "@/assets/designs/design-11.webp.asset.json";
import d12 from "@/assets/designs/design-12.webp.asset.json";
import d13 from "@/assets/designs/design-13.webp.asset.json";
import d14 from "@/assets/designs/design-14.webp.asset.json";
import d15 from "@/assets/designs/design-15.webp.asset.json";

export type Design = {
  id: string;
  title: string;
  category: string;
  image: string;
};

// Add only Mohamed's approved artwork, using imported asset pointers.
export const designs: Design[] = [
  { id: "sat-free-story", title: "Free SAT Resources — Story", category: "SAT", image: d1.url },
  { id: "sat-free-poster", title: "Free Official SAT Practice", category: "SAT", image: d2.url },
  { id: "mousasat-exams", title: "MouSaSAT — Exams & Question Bank", category: "MouSaSAT", image: d3.url },
  { id: "mousasat-topics", title: "MouSaSAT — New Topics", category: "MouSaSAT", image: d4.url },
  { id: "mousasat-parents", title: "MouSaSAT — Parent Follow-Up", category: "MouSaSAT", image: d5.url },
  { id: "mousasat-train", title: "Train Like the Real SAT", category: "MouSaSAT", image: d6.url },
  { id: "much-to-be", title: "Much to Do, Learn, Be", category: "Personal", image: d7.url },
  { id: "mousasat-forms", title: "MouSaSAT — Form A & B", category: "MouSaSAT", image: d8.url },
  { id: "mousasat-follow", title: "MouSaSAT — Follow Us", category: "MouSaSAT", image: d9.url },
  { id: "mousasat-unlocked", title: "Real SAT Exams Unlocked", category: "MouSaSAT", image: d10.url },
  { id: "mousasat-subscribe", title: "How to Subscribe", category: "MouSaSAT", image: d11.url },
  { id: "mousasat-account", title: "How to Create Your Account", category: "MouSaSAT", image: d12.url },
  { id: "mousasat-bank", title: "Question Bank — 5,067 Questions", category: "MouSaSAT", image: d13.url },
  { id: "itc-2026", title: "ITC-Egypt 2026 × VisionTrack AI", category: "Events", image: d14.url },
  { id: "mousasat-more", title: "More Than Just Practice", category: "MouSaSAT", image: d15.url },
];
