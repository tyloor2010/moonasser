import { useEffect, useRef, useState } from "react";

export const TICKER = ["C++", "AI", "WEB DEV", "ROBOTICS", "UNITY GAMES", "VIDEO", "DESIGN", "MOTION"];
const HELP = ["Students", "SAT Learners", "Schools", "Robotics Teams", "Startups", "Brands", "Game Developers", "AI Builders", "Video Editors"];
// [word, x, y] offsets in vmin around the centre, traced from the reference video
const CLUSTER: [string, number, number][] = [
  ["أهلا", -9, -14], ["hola", -24, -8], ["bonjour", 22, -10], ["hallo", -34, 2],
  ["привет", 34, -2], ["ciao", -20, 7], ["こんにちは", 20, 9], ["olá", 12, 14], ["hello", -2, 0],
];

export const Ticker = () => (
  <div className="w-full overflow-hidden border-y-2 border-reel-ink bg-reel-ink py-2.5">
    <div className="intro-ticker flex w-max gap-8 whitespace-nowrap text-sm font-black text-reel-paper md:text-base">
      {[...TICKER, ...TICKER, ...TICKER].map((t, i) => <span key={i}>{t} <span className="text-reel-red">✦</span></span>)}
    </div>
  </div>
);

const c = (v: number) => Math.min(1, Math.max(0, v));
/** map progress p from [a,b] to 0..1 */
const seg = (p: number, a: number, b: number) => c((p - a) / (b - a));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const back = (t: number) => { const s = 1.7; t = t - 1; return t * t * ((s + 1) * t + s) + 1; };

/**
 * Scroll-scrubbed entrance (from Mohamed's preview video). Nothing auto-plays:
 * every step advances only as the visitor scrolls.
 */
const SiteHero = () => {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    // Smoothed scrubbing: the animation eases toward the scroll position
    // instead of jumping with every flick, so phone swipes feel calm.
    let raf = 0, target = 0, cur = 0;
    const read = () => {
      const el = ref.current; if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      target = c(-el.getBoundingClientRect().top / total);
    };
    const loop = () => {
      cur += (target - cur) * 0.14; if (Math.abs(target - cur) < 0.0005) cur = target;
      if (Math.abs(target - cur) < 0.0005) cur = target;
      setP(cur);
      raf = cur === target ? 0 : requestAnimationFrame(loop);
    };
    const on = () => { read(); if (!raf) raf = requestAnimationFrame(loop); };
    read(); cur = target; setP(cur);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  // timeline
  const conv = ease(seg(p, 0.01, 0.12));          // words converge
  const hello = seg(p, 0.1, 0.13);           // hello appears
  const grow = ease(seg(p, 0.17, 0.25));      // hello grows
  const red = Math.pow(seg(p, 0.26, 0.34), 1.6);       // red wipes up
  const intro = ease(seg(p, 0.3, 0.4));       // I'm Mohamed rises
  const egypt = back(seg(p, 0.38, 0.44));     // Egypt pops
  const tick = ease(seg(p, 0.4, 0.46));       // ticker slides in
  const lift = ease(seg(p, 0.5, 0.6));        // intro + ticker move up and out
  const nja = ease(seg(p, 0.55, 0.62));       // "not just another"
  const partner = back(seg(p, 0.6, 0.67));    // PARTNER slams
  const out = ease(seg(p, 0.74, 0.82));       // red slides away
  const help = ease(seg(p, 0.8, 0.85));       // I help

  return (
    <section id="top" ref={ref} className="relative h-[650svh] font-reel md:h-[450vh]" aria-label="Intro">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-reel-paper">

        {/* 1: a fixed cluster of "hello" in many languages fades in wide,
               then shrinks into the centre and becomes one "hello" (as in the video) */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: seg(p, 0.005, 0.035) * (1 - hello) }}>
          <div className="relative h-0 w-0 will-change-transform"
            style={{ transform: `translateY(${(1 - conv) * -12}vh) scale(${1.7 - conv * 1.55}) rotate(${(1 - conv) * -4}deg)` }}>
            {CLUSTER.map(([w, x, y]) => (
              <span key={w} className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[11px] text-reel-ink/55"
                style={{ left: `${x}vmin`, top: `${y}vmin` }}>{w}</span>
            ))}
          </div>
        </div>

        {/* 2: hello */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: hello * (1 - c((red - 0.5) * 2)) }}>
          <h1 className="font-black leading-none tracking-tighter will-change-transform"
            style={{ fontSize: "clamp(1.6rem,7vw,3.5rem)", transform: `scale(${1 + grow * 3.4})`, color: `hsl(var(--reel-ink) / ${0.55 + seg(p, 0.1, 0.15) * 0.45 - seg(p, 0.23, 0.27) * 0.65})` }}>hello</h1>
        </div>

        {/* 3: red stage */}
        <div className="absolute inset-0 bg-reel-red" style={{ clipPath: `circle(${red * 150}vmax at 50% 50%)`, transform: `translateY(${-out * 100}%)` }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-8" style={{ transform: `translateY(${-lift * 38}vh)`, opacity: 1 - seg(p, 0.52, 0.58) }}>
            <div className="flex max-w-xl flex-col items-center px-6 text-center text-reel-paper"
              style={{ transform: `translateY(${(1 - intro) * 60}px)`, opacity: intro }}>
              <span className="text-sm font-bold uppercase tracking-[0.3em] text-reel-paper/80 md:text-base">hey, I'm</span>
              <span className="mt-1 font-reel-display text-6xl leading-none md:text-8xl">Mohamed</span>
              <span className="mt-4 text-lg font-bold leading-snug md:text-2xl">
                creative developer · motion graphics editor · creative designer
              </span>
              <span className="mt-5 flex items-center gap-2 text-lg font-bold md:text-2xl">based in
                <span className="inline-block rounded-md border-2 border-reel-ink bg-reel-yellow px-3 py-0.5 font-reel-display text-reel-ink shadow-[3px_3px_0_hsl(var(--reel-ink))]"
                  style={{ transform: `scale(${egypt}) rotate(-3deg)` }}>Alex</span></span>
            </div>
            <div className="w-full" style={{ opacity: tick, transform: `scaleY(${0.4 + tick * 0.6})` }}><Ticker /></div>
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2" style={{ opacity: nja }}>
            <p className="text-2xl font-bold text-reel-paper md:text-4xl" style={{ transform: `translateY(${(1 - nja) * 40}px)` }}>not just another</p>
            <div className="relative rounded-md border-2 border-reel-ink bg-reel-paper px-6 py-2 shadow-[5px_5px_0_hsl(var(--reel-ink))]"
              style={{ transform: `scale(${partner}) rotate(${-14 + partner * 12}deg)` }}>
              <span className="absolute -top-5 left-0 text-xs font-bold text-reel-paper">YOUR</span>
              <span className="font-reel-display text-3xl text-[hsl(220_80%_45%)] md:text-6xl">PARTNER</span>
            </div>
            <p className="mt-6 max-w-md px-6 text-center text-sm text-reel-paper/85 md:text-base" style={{ opacity: seg(p, 0.66, 0.72) }}>
              I sell digital products — websites, videos, motion graphics and creative designs.
            </p>
          </div>
        </div>

        {/* 4: I help + tags drop with scroll */}
        <div className="absolute inset-0 flex items-center justify-center px-4" style={{ opacity: help }}>
          <div className="flex flex-col items-start gap-4 md:flex-row">
            <span className="text-4xl font-black text-reel-ink md:text-6xl">I help</span>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:gap-3">
              {HELP.map((t, i) => {
                const d = back(seg(p, 0.84 + i * 0.014, 0.88 + i * 0.014));
                return (
                  <span key={t} className="rounded-md border-2 border-reel-ink bg-reel-yellow px-3 py-2 text-center text-sm font-black text-reel-ink shadow-[3px_3px_0_hsl(var(--reel-ink))] md:text-lg"
                    style={{ transform: `translateY(${(1 - d) * -70}vh) rotate(${(1 - d) * 25 + ((i % 3) * 3 - 3)}deg)`, opacity: d > 0 ? 1 : 0 }}>{t}</span>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SiteHero;
