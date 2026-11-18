import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Layers, Box, FileImage, Ruler } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import device from "@/assets/vision-box/device-detail.webp.asset.json";
import overview from "@/assets/vision-box/overview.webp.asset.json";
import assembly from "@/assets/vision-box/assembly.webp.asset.json";
import exploded from "@/assets/vision-box/exploded-assembly.webp.asset.json";
import cad from "@/assets/vision-box/cad-views.webp.asset.json";
import blueprint from "@/assets/vision-box/shell-blueprint.webp.asset.json";

const drawings = [
  { src: device.url, title: "Vision Box", detail: "Hardware concept · ESP32-CAM / OV2640", alt: "Vision Box smart-camera hardware concept" },
  { src: overview.url, title: "Vision Box", detail: "Smart vision unit · ESP32-CAM edition", alt: "Vision Box hardware concept, component breakdown and capture-to-alert workflow" },
  { src: assembly.url, title: "Inside the build", detail: "Assembly sequence", alt: "Vision Box assembly diagram showing the enclosure, battery, camera and front cover" },
  { src: exploded.url, title: "Every layer, exposed", detail: "Exploded assembly", alt: "Exploded Vision Box design showing internal component placement and mounting screws" },
  { src: cad.url, title: "From sketch to shell", detail: "CAD design views", alt: "Vision Box enclosure design in perspective, internal and side views" },
  { src: blueprint.url, title: "Designed from the inside out", detail: "Enclosure blueprint", alt: "Vision Box enclosure blueprint with battery bay, mounting recess and cross-section" },
];

export default function SiteVisionTrack() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const touchStart = useRef<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const drawing = drawings[index];
  if (!drawing) return null;

  const select = (next: number) => {
    const selected = (next + drawings.length) % drawings.length;
    setIndex(selected);
    const thumbnail = strip.current?.children.item(selected);
    if (thumbnail instanceof HTMLElement && strip.current) {
      strip.current.scrollTo({ left: thumbnail.offsetLeft - strip.current.offsetLeft, behavior: "instant" });
    }
  };

  return (
    <section id="vision-track-isef" aria-labelledby="vision-track-heading" className="overflow-hidden bg-reel-paper font-reel text-reel-ink">
      <div className="mx-auto max-w-6xl px-4 pt-8 md:px-8 md:pt-12">
        <div className="flex items-center justify-between gap-4 border-t-2 border-reel-ink pt-4 text-xs font-black uppercase">
          <span>Built by Mohamed Nasser</span>
          <span className="-rotate-3 bg-reel-yellow px-3 py-2">ISEF / 2026</span>
        </div>
        <h2 id="vision-track-heading" className="mt-5 font-reel-display text-5xl leading-[1] sm:text-6xl md:text-7xl">VISION <span className="text-reel-red">TRACK AI.</span></h2>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3 pb-5">
          <p className="max-w-lg text-base leading-relaxed text-reel-ink/70">One of my most ambitious projects.<br />Finding missing people through AI & computer vision.</p>
          <Button asChild variant="link" className="h-11 px-0 text-base font-black text-reel-ink">
            <a href="https://visiontrackai.site/" target="_blank" rel="noopener noreferrer">Explore the project <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-8 md:px-8">
        <div ref={strip} className="relative mt-4 flex overflow-x-auto border-b-2 border-reel-ink" aria-label="Vision Box drawings">
          {drawings.map((item, i) => {
            const Icon = [Box, FileImage, Layers, Layers, Ruler, FileImage][i] ?? FileImage;
            return <Button key={item.src} variant="ghost" onClick={() => select(i)} aria-label={`Show ${item.title}`} aria-pressed={i === index} className={`h-14 shrink-0 gap-2 rounded-none border-x border-t-2 border-reel-ink px-4 font-bold ${i === index ? "bg-reel-yellow text-reel-ink hover:bg-reel-yellow" : "bg-muted text-reel-ink hover:bg-reel-yellow/40"}`}><Icon aria-hidden="true" />{["Vision Box", "Overview", "Assembly", "Exploded", "CAD views", "Blueprint"][i]}</Button>;
          })}
        </div>
        <figure className="border-b-2 border-reel-ink pb-5">
          <div className="relative aspect-[3/2] bg-muted md:aspect-[2/1]"
            onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
            onTouchEnd={(event) => {
              const end = event.changedTouches[0]?.clientX;
              if (touchStart.current !== null && end !== undefined && Math.abs(end - touchStart.current) > 45) select(index + (end < touchStart.current ? 1 : -1));
              touchStart.current = null;
            }}>
            <img src={drawing.src} alt={drawing.alt} loading="lazy" decoding="async" className="h-full w-full object-contain" />
            <Button variant="secondary" size="icon" onClick={() => setOpen(true)} aria-label={`Expand ${drawing.title}`} title="Expand image" className="absolute bottom-3 right-3 rounded-none"><Expand aria-hidden="true" /></Button>
          </div>
          <figcaption className="flex min-h-16 items-center justify-between gap-3 pt-3">
            <div className="min-w-0"><p className="text-xs font-black uppercase text-reel-red">{String(index + 1).padStart(2, "0")} / 06 · {drawing.detail}</p><h4 className="mt-1 text-lg font-black md:text-xl">{drawing.title}</h4></div>
            <div className="flex shrink-0 gap-2">
              <Button variant="outline" size="icon" onClick={() => select(index - 1)} aria-label="Previous Vision Box image" title="Previous image" className="rounded-none border-reel-ink"><ChevronLeft aria-hidden="true" /></Button>
              <Button variant="outline" size="icon" onClick={() => select(index + 1)} aria-label="Next Vision Box image" title="Next image" className="rounded-none border-reel-ink"><ChevronRight aria-hidden="true" /></Button>
            </div>
          </figcaption>
        </figure>
        <p className="mt-4 text-xs text-reel-ink/50">Vision Box · Hardware concept & engineering visualisations</p>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[94svh] w-[calc(100%-2rem)] max-w-6xl overflow-auto rounded-lg p-4 pt-10">
          <DialogTitle>{drawing.title}</DialogTitle>
          <DialogDescription>{drawing.detail} · Vision Track AI / ISEF 2026</DialogDescription>
          <img src={drawing.src} alt={drawing.alt} className="max-h-[72svh] w-full object-contain" />
        </DialogContent>
      </Dialog>
    </section>
  );
}