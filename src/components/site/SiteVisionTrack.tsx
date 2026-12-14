import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import device from "@/assets/vision-box/device-detail.webp.asset.json";
import overview from "@/assets/vision-box/overview.webp.asset.json";
import assembly from "@/assets/vision-box/assembly.webp.asset.json";
import exploded from "@/assets/vision-box/exploded-assembly.webp.asset.json";
import cad from "@/assets/vision-box/cad-views.webp.asset.json";
import blueprint from "@/assets/vision-box/shell-blueprint.webp.asset.json";

const drawings = [
  {
    src: device.url,
    title: "Vision Box",
    detail: "Hardware concept · ESP32-CAM / OV2640",
    alt: "Vision Box smart-camera hardware concept",
  },
  {
    src: overview.url,
    title: "Vision Box",
    detail: "Smart vision unit · ESP32-CAM edition",
    alt: "Vision Box hardware concept, component breakdown and capture-to-alert workflow",
  },
  {
    src: assembly.url,
    title: "Inside the build",
    detail: "Assembly sequence",
    alt: "Vision Box assembly diagram showing the enclosure, battery, camera and front cover",
  },
  {
    src: exploded.url,
    title: "Every layer, exposed",
    detail: "Exploded assembly",
    alt: "Exploded Vision Box design showing internal component placement and mounting screws",
  },
  {
    src: cad.url,
    title: "From sketch to shell",
    detail: "CAD design views",
    alt: "Vision Box enclosure design in perspective, internal and side views",
  },
  {
    src: blueprint.url,
    title: "Designed from the inside out",
    detail: "Enclosure blueprint",
    alt: "Vision Box enclosure blueprint with battery bay, mounting recess and cross-section",
  },
];

export default function SiteVisionTrack() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const touchStart = useRef<number | null>(null);
  const drawing = drawings[index];
  if (!drawing) return null;

  const select = (next: number) => {
    const selected = (next + drawings.length) % drawings.length;
    setIndex(selected);
  };

  return (
    <section
      id="vision-track-isef"
      aria-labelledby="vision-track-heading"
      className="overflow-hidden bg-reel-paper font-reel text-reel-ink"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-10 md:py-14">
        <div className="text-center">
          <span className="inline-block rotate-2 rounded bg-reel-yellow px-3 py-1 text-xs font-black uppercase">
            ISEF 2026 · Built by me
          </span>
          <h2
            id="vision-track-heading"
            className="mt-4 text-4xl font-black leading-tight sm:text-5xl md:text-7xl"
          >
            Vision Track <span className="text-reel-red">AI.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-reel-ink/60">
            One of my most ambitious projects — AI & computer vision for
            missing-person search.
          </p>
        </div>

        <div
          className="relative mx-auto mt-8 max-w-4xl"
          onTouchStart={(event) => {
            touchStart.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const end = event.changedTouches[0]?.clientX;
            if (
              touchStart.current !== null &&
              end !== undefined &&
              Math.abs(end - touchStart.current) > 45
            )
              select(index + (end < touchStart.current ? 1 : -1));
            touchStart.current = null;
          }}
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg border-2 border-reel-ink bg-muted shadow-[8px_8px_0_hsl(var(--reel-yellow))]">
            <img
              src={drawing.src}
              alt={drawing.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
            <Button
              variant="secondary"
              size="icon"
              onClick={() => setOpen(true)}
              aria-label={`Expand ${drawing.title}`}
              title="Expand image"
              className="absolute bottom-3 right-3 rounded-full"
            >
              <Expand aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mx-auto mt-6 flex max-w-lg items-center justify-center gap-3 md:gap-5">
          <Button
            variant="outline"
            size="icon"
            onClick={() => select(index - 1)}
            aria-label="Previous Vision Box image"
            title="Previous image"
            className="h-11 w-11 shrink-0 rounded-full border-2 border-reel-ink shadow-[3px_3px_0_hsl(var(--reel-ink))]"
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <div className="min-w-0 flex-1 text-center" aria-live="polite">
            <h3 className="text-xl font-black md:text-2xl">{drawing.title}</h3>
            <p className="mt-1 text-xs font-bold uppercase text-reel-red">
              {String(index + 1).padStart(2, "0")} / 06 · {drawing.detail}
            </p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => select(index + 1)}
            aria-label="Next Vision Box image"
            title="Next image"
            className="h-11 w-11 shrink-0 rounded-full border-2 border-reel-ink shadow-[3px_3px_0_hsl(var(--reel-ink))]"
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
        <div
          className="mt-3 flex justify-center gap-1"
          aria-label="Vision Box drawings"
        >
          {drawings.map((item, i) => (
            <Button
              key={item.src}
              variant="ghost"
              size="icon"
              onClick={() => select(i)}
              aria-label={`Show drawing ${i + 1}: ${item.title}`}
              aria-pressed={i === index}
              title={item.detail}
              className="h-9 w-9 rounded-full"
            >
              <span
                className={`block h-2.5 rounded-full ${i === index ? "w-7 bg-reel-red" : "w-2.5 bg-reel-ink/25"}`}
              />
            </Button>
          ))}
        </div>
        <div className="mt-2 text-center">
          <Button asChild variant="link" className="font-black text-reel-ink">
            <a
              href="https://visiontrackai.site/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore the project <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[94svh] w-[calc(100%-2rem)] max-w-6xl overflow-auto rounded-lg p-4 pt-10">
          <DialogTitle>{drawing.title}</DialogTitle>
          <DialogDescription>
            {drawing.detail} · Vision Track AI / ISEF 2026
          </DialogDescription>
          <div className="aspect-[16/10] w-full">
            <img
              src={drawing.src}
              alt={drawing.alt}
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
