import { useState } from "react";
import Reveal from "./Reveal";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import d469 from "@/assets/designs/design-469.webp.asset.json";
import d470 from "@/assets/designs/design-470.webp.asset.json";
import d471 from "@/assets/designs/design-471.webp.asset.json";
import d472 from "@/assets/designs/design-472.webp.asset.json";

const KITS = [
  { no: "01", name: "Moonasser", img: d469.url },
  { no: "02", name: "Eng. Ahmed El-Monayer", img: d470.url },
  { no: "03", name: "Mohammed Sayyadn", img: d471.url },
  { no: "04", name: "Ahmed Ibrahim", img: d472.url },
];

const SiteApparel = () => {
  const [open, setOpen] = useState<number | null>(null);
  const kit = open === null ? undefined : KITS[open];
  return (
    <section id="apparel" className="scroll-mt-14 bg-reel-paper font-reel">
      <div className="mx-auto w-full max-w-[1800px] px-4 py-24 md:px-8">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b-2 border-reel-ink pb-8">
          <div>
            <p className="text-xl font-bold text-reel-red md:text-2xl">apparel design</p>
            <h2 className="text-5xl font-black tracking-tight text-reel-ink md:text-8xl">team kits.</h2>
          </div>
          <div className="max-w-sm">
            <span className="inline-block -rotate-2 rounded bg-reel-yellow px-2 py-1 text-xs font-black uppercase text-reel-ink">Synexis Aerospace · NASA Space Apps 2026</span>
            <p className="mt-3 text-sm text-reel-ink/70">I designed the official team sweatshirts for Synexis Aerospace: the front crest, sleeve patches, and a numbered back print for every member. EARTH / ORBIT / BEYOND.</p>
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {KITS.map((k, i) => (
            <Reveal key={k.no} anim="intro-drop" delay={i * 90}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`View sweatshirt ${k.no} — ${k.name}`}
                className="group block w-full overflow-hidden rounded-lg border-2 border-reel-ink bg-reel-paper text-left shadow-[4px_4px_0_hsl(var(--reel-ink))] transition-transform motion-safe:hover:-translate-y-1">
                <div className="aspect-[16/10] w-full bg-reel-paper"><img src={k.img} alt={`Synexis sweatshirt ${k.no} — ${k.name}`} loading="lazy" decoding="async" className="h-full w-full object-contain" /></div>
                <div className="flex items-center justify-between border-t-2 border-reel-ink px-4 py-3">
                  <span className="text-lg font-black text-reel-ink">{k.name}</span>
                  <span className="rounded bg-reel-red px-2 text-sm font-black text-reel-paper">{k.no}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-sm font-bold text-reel-ink">Designed by Mohamed Nasser — concept, artwork & print-ready files.</p>
      </div>
      <Dialog open={kit !== undefined} onOpenChange={(o) => { if (!o) setOpen(null); }}>
        <DialogContent aria-describedby={undefined} className="max-w-5xl bg-background p-4 pt-12">
          {kit && <><DialogTitle>Synexis Aerospace — {kit.name} {kit.no}</DialogTitle><img src={kit.img} alt={kit.name} className="max-h-[75svh] w-full object-contain" /></>}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default SiteApparel;
