import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import d469 from "@/assets/designs/design-469.webp.asset.json";
import d470 from "@/assets/designs/design-470.webp.asset.json";
import d471 from "@/assets/designs/design-471.webp.asset.json";
import d472 from "@/assets/designs/design-472.webp.asset.json";

const LOOKS = [
  { no: "01", name: "Moonasser", img: d469.url },
  { no: "02", name: "Eng. Ahmed El-Monayer", img: d470.url },
  { no: "03", name: "Mohammed Sayyadn", img: d471.url },
  { no: "04", name: "Ahmed Ibrahim", img: d472.url },
];

const SiteApparel = () => {
  const [i, setI] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const startX = useRef<number | null>(null);
  const look = LOOKS[i];
  const go = (step: number) =>
    setI((v) => (v + step + LOOKS.length) % LOOKS.length);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((e.clientY - r.top) / r.height - 0.5) * -14,
      y: ((e.clientX - r.left) / r.width - 0.5) * 18,
    });
  };

  return (
    <section
      id="apparel"
      className="scroll-mt-14 overflow-hidden bg-reel-paper font-reel"
    >
      <div className="mx-auto w-full max-w-[1800px] px-4 py-20 md:px-10 md:py-24">
        <Reveal className="text-center">
          <span className="inline-block -rotate-2 rounded bg-reel-yellow px-3 py-1 text-xs font-black uppercase text-reel-ink md:text-sm">
            New drop · designed by me
          </span>
          <h2 className="mt-4 text-5xl font-black tracking-tight text-reel-ink md:text-8xl">
            team kits.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-reel-ink/60">
            Official Synexis Aerospace sweatshirts for NASA Space Apps 2026.
          </p>
        </Reveal>

        <div
          className="relative mt-10 flex items-center justify-center [perspective:1400px]"
          onPointerMove={onMove}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          onTouchStart={(e) => {
            startX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (startX.current === null) return;
            const dx = e.changedTouches[0].clientX - startX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            startX.current = null;
          }}
        >
          <div
            className="relative w-full max-w-4xl transition-transform duration-300 ease-out"
            style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
          >
            <img
              key={look.img}
              src={look.img}
              alt={`Synexis team sweatshirt ${look.no} — ${look.name}`}
              loading="lazy"
              decoding="async"
              className="relative aspect-[16/10] w-full rounded-xl border-2 border-reel-ink object-contain shadow-[10px_10px_0_hsl(var(--reel-red))] animate-in fade-in zoom-in-90 duration-500"
            />
          </div>
          <div
            aria-hidden
            className="absolute bottom-0 left-1/2 h-6 w-2/3 -translate-x-1/2 rounded-[50%] bg-reel-ink/15 blur-xl"
          />
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous sweatshirt"
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-reel-ink bg-reel-paper text-reel-ink shadow-[3px_3px_0_hsl(var(--reel-ink))]"
          >
            <ChevronLeft />
          </button>
          <p
            key={look.no}
            className="min-w-[12rem] text-center animate-in fade-in duration-300"
          >
            <span className="block text-xl font-black text-reel-ink md:text-2xl">
              {look.name}
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-reel-red">
              No. {look.no} / {String(LOOKS.length).padStart(2, "0")}
            </span>
          </p>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next sweatshirt"
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-reel-ink bg-reel-paper text-reel-ink shadow-[3px_3px_0_hsl(var(--reel-ink))]"
          >
            <ChevronRight />
          </button>
        </div>
        <div className="mt-5 flex justify-center gap-2">
          {LOOKS.map((l, n) => (
            <button
              key={l.no}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show ${l.name}`}
              aria-pressed={n === i}
              className={`h-2.5 rounded-full transition-all ${n === i ? "w-8 bg-reel-red" : "w-2.5 bg-reel-ink/25"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SiteApparel;
