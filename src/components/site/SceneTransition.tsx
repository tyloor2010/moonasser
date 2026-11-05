import { useEffect, useRef } from "react";

type Tone = "red" | "yellow" | "ink";
const TONES: Record<Tone, { bg: string; fg: string }> = {
  red: { bg: "bg-reel-red", fg: "text-reel-paper" },
  yellow: { bg: "bg-reel-yellow", fg: "text-reel-ink" },
  ink: { bg: "bg-reel-ink", fg: "text-reel-paper" },
};

const c = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => c((p - a) / (b - a));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Scroll-scrubbed scene change between sections, in the same language as the intro:
 * a colour circle opens from the centre, a big word grows, then it all slides away.
 * Writes styles straight to the DOM each frame (no React re-renders) to stay smooth.
 */
const SceneTransition = ({ word, kicker, tone = "red" }: { word: string; kicker?: string; tone?: Tone }) => {
  const ref = useRef<HTMLDivElement>(null);
  const circle = useRef<HTMLDivElement>(null);
  const big = useRef<HTMLDivElement>(null);
  const small = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0, cur = 0, target = 0, visible = false;
    const read = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      target = c(-r.top / total);
    };
    const paint = () => {
      const p = cur;
      const open = ease(seg(p, 0.05, 0.4));
      const grow = ease(seg(p, 0.2, 0.6));
      const out = ease(seg(p, 0.75, 1));
      if (circle.current) {
        circle.current.style.clipPath = `circle(${open * 150}vmax at 50% 50%)`;
        circle.current.style.transform = `translate3d(0,${-out * 100}%,0)`;
      }
      if (big.current) {
        big.current.style.transform = `scale(${(0.25 + grow * 0.75)}) rotate(${(1 - grow) * -8}deg)`;
        big.current.style.opacity = String(seg(p, 0.18, 0.3));
      }
      if (small.current) {
        small.current.style.opacity = String(seg(p, 0.45, 0.55));
        small.current.style.transform = `translate3d(0,${(1 - seg(p, 0.45, 0.6)) * 30}px,0)`;
      }
    };
    const loop = () => {
      cur += (target - cur) * 0.22;
      if (Math.abs(target - cur) < 0.0005) cur = target;
      paint();
      raf = cur === target ? 0 : requestAnimationFrame(loop);
    };
    const on = () => { if (!visible) return; read(); if (!raf) raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; on(); });
    io.observe(el);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    read(); cur = target; paint();
    return () => { io.disconnect(); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  const t = TONES[tone];
  return (
    <div ref={ref} className="relative h-[220svh] bg-reel-paper font-reel" aria-hidden="true">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={circle} className={`absolute inset-0 flex flex-col items-center justify-center ${t.bg}`} style={{ clipPath: "circle(0 at 50% 50%)" }}>
          <div ref={big} className={`font-reel-display leading-none tracking-tight ${t.fg}`} style={{ fontSize: "clamp(4rem,22vw,16rem)" }}>{word}</div>
          {kicker && <p ref={small} className={`mt-4 px-6 text-center text-lg font-bold md:text-2xl ${t.fg}`}>{kicker}</p>}
        </div>
      </div>
    </div>
  );
};

export default SceneTransition;
