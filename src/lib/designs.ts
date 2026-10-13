import d1 from "@/assets/designs/design-1.webp.asset.json";
import d2 from "@/assets/designs/design-2.webp.asset.json";
import d3 from "@/assets/designs/design-3.webp.asset.json";
import d4 from "@/assets/designs/design-4.webp.asset.json";
import d5 from "@/assets/designs/design-5.webp.asset.json";
import d6 from "@/assets/designs/design-6.webp.asset.json";
import d7 from "@/assets/designs/design-7.webp.asset.json";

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
];
