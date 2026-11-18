import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Camera, Cpu, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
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
    <section id="vision-track-isef" aria-labelledby="vision-track-heading" className="bg-reel-ink py-16 font-reel text-reel-paper md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-reel-paper/25 pb-5">
          <span className="text-xs font-bold uppercase">Featured project / 2026</span>
          <span className="bg-reel-yellow px-3 py-1 text-sm font-black text-reel-ink">ISEF 2026</span>
        </div>
        <h2 id="vision-track-heading" className="mt-8 font-reel-display text-4xl leading-[1.05] sm:text-6xl md:text-7xl">VISION TRACK <span className="text-reel-yellow">AI.</span></h2>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-2xl text-base leading-relaxed text-reel-paper/75 md:text-lg">One of my most ambitious projects. AI-powered missing-person search meets Vision Box — a compact smart-camera concept, designed from the electronics to the enclosure.</p>
          <Button asChild className="h-11 rounded-none bg-reel-red px-5 font-bold text-reel-paper hover:bg-reel-red/90">
            <a href="https://visiontrackai.site/" target="_blank" rel="noopener noreferrer">View project <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>

        <figure className="mt-10">
          <div className="relative aspect-[1920/1072] overflow-hidden bg-muted"
            onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
            onTouchEnd={(event) => {
              const end = event.changedTouches[0]?.clientX;
              if (touchStart.current !== null && end !== undefined && Math.abs(end - touchStart.current) > 45) select(index + (end < touchStart.current ? 1 : -1));
              touchStart.current = null;
            }}>
            <img src={drawing.src} alt={drawing.alt} loading="lazy" decoding="async" className="h-full w-full object-contain" />
            <Button variant="secondary" size="icon" onClick={() => setOpen(true)} aria-label={`Expand ${drawing.title}`} title="Expand image" className="absolute bottom-3 right-3 rounded-none"><Expand aria-hidden="true" /></Button>
          </div>
          <figcaption className="flex min-h-24 items-center justify-between gap-3 border-b border-reel-paper/25 py-4">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase text-reel-yellow">{String(index + 1).padStart(2, "0")} / 05 · {drawing.detail}</p>
              <h3 className="mt-1 text-lg font-black md:text-2xl">{drawing.title}</h3>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button variant="outline" size="icon" onClick={() => select(index - 1)} aria-label="Previous Vision Box image" title="Previous image" className="rounded-none border-reel-paper/30 bg-reel-ink text-reel-paper"><ChevronLeft aria-hidden="true" /></Button>
              <Button variant="outline" size="icon" onClick={() => select(index + 1)} aria-label="Next Vision Box image" title="Next image" className="rounded-none border-reel-paper/30 bg-reel-ink text-reel-paper"><ChevronRight aria-hidden="true" /></Button>
            </div>
          </figcaption>
        </figure>

        <div ref={strip} className="relative mt-5 flex gap-3 overflow-x-auto pb-3" aria-label="Vision Box drawings">
          {drawings.map((item, i) => (
            <Button key={item.src} variant="ghost" onClick={() => select(i)} aria-label={`Show ${item.title}`} aria-pressed={i === index} className={`h-auto w-36 shrink-0 flex-col items-start gap-2 whitespace-normal rounded-none border-2 p-1 text-left text-reel-paper hover:bg-reel-paper/10 hover:text-reel-paper sm:w-44 ${i === index ? "border-reel-yellow" : "border-transparent"}`}>
              <img src={item.src} alt="" loading="lazy" decoding="async" className="aspect-[1920/1072] w-full bg-muted object-contain" />
              <span className="px-1 pb-1 text-xs">{String(i + 1).padStart(2, "0")} · {item.detail}</span>
            </Button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 border-t border-reel-paper/25 pt-8 md:grid-cols-3">
          {[
            { icon: Camera, label: "01 / The purpose", title: "A face. A match. A lead.", text: "Vision Track AI focuses on finding missing people through computer vision and face matching." },
            { icon: Cpu, label: "02 / The hardware concept", title: "Meet Vision Box.", text: "An ESP32-CAM and OV2640 camera at the centre of a compact unit, with USB-C power and a rechargeable battery in the design." },
            { icon: Layers, label: "03 / The engineering", title: "More than the exterior.", text: "Assembly studies, internal component layouts and CAD enclosure views explore how the device fits together." },
          ].map(({ icon: Icon, label, title, text }) => (
            <div key={label}>
              <div className="flex items-center gap-3 text-reel-yellow"><Icon className="h-5 w-5" aria-hidden="true" /><span className="text-xs font-bold uppercase">{label}</span></div>
              <h3 className="mt-4 text-xl font-black">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-reel-paper/65">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-xs text-reel-paper/50">Vision Box · Hardware concept & engineering visualisations</p>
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