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
  const startX = useRef<number | null>(null);
  const look = LOOKS[i];
  const go = (step: number) => setI((v) => (v + step + LOOKS.length) % LOOKS.length);

  return (
    <section id="apparel" className="scroll-mt-14 overflow-hidden bg-reel-ink font-reel text-reel-paper">
      <div className="mx-auto w-full max-w-[1800px] px-4 py-20 md:px-10 md:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-reel-paper/20 pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-reel-yellow">The Collection · Fall 2026</p>
            <h2 className="mt-3 text-6xl font-black uppercase leading-[0.85] tracking-tight md:text-[9rem]">Synexis<br /><span className="text-reel-red">Team Kit.</span></h2>
          </div>
          <div className="max-w-sm text-sm text-reel-paper/70">
            <p className="font-bold uppercase tracking-[0.25em] text-reel-paper">Designed by Mohamed Nasser</p>
            <p className="mt-2">Official team sweatshirts for Synexis Aerospace at NASA Space Apps 2026. Front crest, sleeve patches and a numbered back for every member. EARTH / ORBIT / BEYOND.</p>
          </div>
        </Reveal>

        <div className="relative mt-10 select-none"
          onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { if (startX.current === null) return; const dx = e.changedTouches[0].clientX - startX.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); startX.current = null; }}>
          <span aria-hidden className="pointer-events-none absolute -top-6 right-0 text-[38vw] font-black leading-none text-transparent md:text-[22rem]" style={{ WebkitTextStroke: "2px hsl(var(--reel-paper) / 0.15)" }}>{look.no}</span>
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_320px]">
            <div className="relative overflow-hidden rounded-sm bg-reel-paper">
              <img key={look.img} src={look.img} alt={`Synexis team sweatshirt ${look.no} — ${look.name}`} decoding="async"
                className="aspect-[16/10] w-full object-contain animate-in fade-in zoom-in-95 duration-500" />
              <span className="absolute left-4 top-4 rounded-sm bg-reel-red px-2 py-1 text-xs font-black uppercase tracking-widest text-reel-paper">Look {look.no} / {String(LOOKS.length).padStart(2, "0")}</span>
            </div>
            <div className="flex flex-col gap-6">
              <div key={look.no} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <p className="text-xs uppercase tracking-[0.4em] text-reel-paper/50">Worn by</p>
                <p className="mt-2 text-3xl font-black uppercase leading-tight md:text-4xl">{look.name}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.3em] text-reel-yellow">Crewneck · White / Signal Red · No. {look.no}</p>
              </div>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => go(-1)} aria-label="Previous look" className="flex h-12 w-12 items-center justify-center rounded-full border border-reel-paper/40 transition-colors hover:bg-reel-paper hover:text-reel-ink"><ChevronLeft /></button>
                <button type="button" onClick={() => go(1)} aria-label="Next look" className="flex h-12 w-12 items-center justify-center rounded-full border border-reel-paper/40 transition-colors hover:bg-reel-paper hover:text-reel-ink"><ChevronRight /></button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-4 gap-2 md:gap-4">
          {LOOKS.map((l, n) => (
            <button key={l.no} type="button" onClick={() => setI(n)} aria-label={`Show look ${l.no} — ${l.name}`} aria-pressed={n === i}
              className={`group text-left transition-opacity ${n === i ? "opacity-100" : "opacity-40 hover:opacity-80"}`}>
              <div className={`overflow-hidden bg-reel-paper ring-2 ${n === i ? "ring-reel-red" : "ring-transparent"}`}><img src={l.img} alt="" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-contain" /></div>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-widest md:text-xs">{l.no} — <span className="hidden sm:inline">{l.name}</span></p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SiteApparel;
