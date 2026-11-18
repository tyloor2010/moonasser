import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, ScanFace, Layers, Box, FileImage, Ruler } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import device from "@/assets/vision-box/device-detail.webp.asset.json";
import overview from "@/assets/vision-box/overview.webp.asset.json";
import assembly from "@/assets/vision-box/assembly.webp.asset.json";
import exploded from "@/assets/vision-box/exploded-assembly.webp.asset.json";
import cad from "@/assets/vision-box/cad-views.webp.asset.json";
import blueprint from "@/assets/vision-box/shell-blueprint.webp.asset.json";

const drawings = [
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
      <div className="mx-auto max-w-6xl px-4 pt-16 md:px-8 md:pt-24">
        <div className="flex items-center justify-between gap-4 border-t-2 border-reel-ink pt-4 text-xs font-black uppercase">
          <span>Built by Mohamed Nasser</span>
          <span className="-rotate-3 bg-reel-yellow px-3 py-2">ISEF / 2026</span>
        </div>
        <h2 id="vision-track-heading" className="mt-9 font-reel-display text-5xl leading-[1] sm:text-7xl md:text-8xl lg:text-9xl">VISION<br /><span className="text-reel-red">TRACK AI.</span></h2>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-5 pb-8">
          <p className="max-w-lg text-base leading-relaxed text-reel-ink/70">One of my most ambitious projects.<br />Finding missing people through AI & computer vision.</p>
          <Button asChild variant="link" className="h-11 px-0 text-base font-black text-reel-ink">
            <a href="https://visiontrackai.site/" target="_blank" rel="noopener noreferrer">Explore the project <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl border-y-2 border-reel-ink">
        <img src={device.url} alt="Vision Box smart-camera hardware concept" loading="lazy" decoding="async" className="aspect-[3/2] w-full object-contain md:aspect-[2/1]" />
        <span className="absolute left-4 top-4 bg-reel-ink px-3 py-2 text-xs font-black uppercase text-reel-paper md:left-8 md:top-8">01 / The hardware concept</span>
        <div className="absolute bottom-4 left-4 bg-reel-yellow px-3 py-2 md:bottom-8 md:left-8">
          <p className="text-2xl font-black md:text-4xl">VISION BOX.</p>
          <p className="text-xs font-bold">ESP32-CAM / OV2640</p>
        </div>
        <span className="absolute bottom-4 right-4 hidden border-l-2 border-reel-ink pl-3 text-xs font-bold md:bottom-8 md:right-8 md:block">Capture.<br />Match.<br />Alert.</span>
      </div>

      <div className="bg-reel-red py-4 text-reel-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm font-black uppercase md:px-8 md:text-lg">
          <span>Not just software.</span><span className="text-reel-yellow">A vision. A device. A purpose.</span><ScanFace className="hidden h-7 w-7 sm:block" aria-hidden="true" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-black uppercase text-reel-red">02 / Open the engineering file</p><h3 className="mt-3 text-4xl font-black md:text-6xl">under the shell.</h3></div>
          <Layers className="h-10 w-10 text-reel-red" aria-hidden="true" />
        </div>
        <div ref={strip} className="relative mt-8 flex overflow-x-auto border-b-2 border-reel-ink" aria-label="Vision Box drawings">
          {drawings.map((item, i) => {
            const Icon = [Box, Layers, Layers, Ruler, FileImage][i] ?? FileImage;
            return <Button key={item.src} variant="ghost" onClick={() => select(i)} aria-label={`Show ${item.title}`} aria-pressed={i === index} className={`h-14 shrink-0 gap-2 rounded-none border-x border-t-2 border-reel-ink px-4 font-bold ${i === index ? "bg-reel-yellow text-reel-ink hover:bg-reel-yellow" : "bg-muted text-reel-ink hover:bg-reel-yellow/40"}`}><Icon aria-hidden="true" />{["Overview", "Assembly", "Exploded", "CAD views", "Blueprint"][i]}</Button>;
          })}
        </div>
        <figure className="border-b-2 border-reel-ink pb-5">
          <div className="relative aspect-[1920/1072] bg-muted"
            onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
            onTouchEnd={(event) => {
              const end = event.changedTouches[0]?.clientX;
              if (touchStart.current !== null && end !== undefined && Math.abs(end - touchStart.current) > 45) select(index + (end < touchStart.current ? 1 : -1));
              touchStart.current = null;
            }}>
            <img src={drawing.src} alt={drawing.alt} loading="lazy" decoding="async" className="h-full w-full object-contain" />
            <Button variant="secondary" size="icon" onClick={() => setOpen(true)} aria-label={`Expand ${drawing.title}`} title="Expand image" className="absolute bottom-3 right-3 rounded-none"><Expand aria-hidden="true" /></Button>
          </div>
          <figcaption className="flex min-h-24 items-center justify-between gap-3 pt-5">
            <div className="min-w-0"><p className="text-xs font-black uppercase text-reel-red">{String(index + 1).padStart(2, "0")} / 05 · {drawing.detail}</p><h4 className="mt-2 text-xl font-black md:text-3xl">{drawing.title}</h4></div>
            <div className="flex shrink-0 gap-2">
              <Button variant="outline" size="icon" onClick={() => select(index - 1)} aria-label="Previous Vision Box image" title="Previous image" className="rounded-none border-reel-ink"><ChevronLeft aria-hidden="true" /></Button>
              <Button variant="outline" size="icon" onClick={() => select(index + 1)} aria-label="Next Vision Box image" title="Next image" className="rounded-none border-reel-ink"><ChevronRight aria-hidden="true" /></Button>
            </div>
          </figcaption>
        </figure>
        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_2fr]">
          <p className="text-xs font-black uppercase text-reel-red">03 / From the inside out</p>
          <p className="max-w-xl text-lg leading-relaxed text-reel-ink/75">Camera. Power. Enclosure. Every layer has a place. These assembly studies and CAD views explore a compact, rechargeable smart-vision unit — the hardware concept behind Vision Box.</p>
        </div>
        <p className="mt-8 text-xs text-reel-ink/50">Vision Box · Hardware concept & engineering visualisations</p>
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