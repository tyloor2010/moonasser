import { useEffect, useRef, useState } from "react";

export const TICKER = ["C++", "AI", "WEB DEV", "ROBOTICS", "UNITY GAMES", "VIDEO", "DESIGN", "MOTION"];
const HELP = ["Students", "SAT Learners", "Schools", "Robotics Teams", "Startups", "Brands", "Game Developers", "AI Builders", "Video Editors"];
const WORDS = ["hola", "bonjour", "привет", "hello", "ciao", "こんにちは", "olá", "أهلا", "hallo", "merhaba", "namaste", "salut"];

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
      cur += (target - cur) * 0.09;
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
  const conv = ease(seg(p, 0, 0.1));          // words converge
  const hello = seg(p, 0.08, 0.13);           // hello appears
  const grow = ease(seg(p, 0.13, 0.24));      // hello grows
  const red = Math.pow(seg(p, 0.24, 0.34), 2);       // red wipes up
  const intro = ease(seg(p, 0.3, 0.4));       // I'm Mohamed rises
  const egypt = back(seg(p, 0.38, 0.44));     // Egypt pops
  const tick = ease(seg(p, 0.4, 0.46));       // ticker slides in
  const lift = ease(seg(p, 0.5, 0.6));        // intro + ticker move up and out
  const nja = ease(seg(p, 0.55, 0.62));       // "not just another"
  const partner = back(seg(p, 0.6, 0.67));    // PARTNER slams
  const out = ease(seg(p, 0.74, 0.82));       // red slides away
  const help = ease(seg(p, 0.8, 0.85));       // I help

  return (
    <section id="top" ref={ref} className="relative h-[1100vh] font-reel md:h-[650vh]" aria-label="Intro">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-reel-paper">

        {/* 1: "hello" in many languages drift as a loose cluster, then collapse into one word */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: seg(p, 0.005, 0.03) * (1 - hello) }}>
          {WORDS.map((w, i) => {
            const ang = (i / WORDS.length) * Math.PI * 2;
            const rad = 14 + (i % 3) * 6;
            const drift = 1 - conv;
            const x = (Math.cos(ang) * rad - 18) * drift, y = (Math.sin(ang) * rad * 0.7 - 22) * drift;
            return (
              <span key={w} className="absolute text-[11px] text-reel-ink/45 will-change-transform md:text-sm"
                style={{ transform: `translate(${x}vw, ${y}vh) rotate(${(i % 2 ? 6 : -6) * drift}deg) scale(${1 - conv * 0.3})`, filter: `blur(${conv > 0.8 ? (conv - 0.8) * 10 : 0}px)` }}>{w}</span>
            );
          })}
        </div>

        {/* 2: hello */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: hello * (1 - c((red - 0.5) * 2)) }}>
          <h1 className="font-black leading-none tracking-tighter will-change-transform"
            style={{ fontSize: "clamp(1.6rem,7vw,3.5rem)", transform: `scale(${1 + grow * 2.6})`, color: `hsl(var(--reel-ink) / ${1 - seg(p, 0.2, 0.26) * 0.65})` }}>hello</h1>
        </div>

        {/* 3: red stage */}
        <div className="absolute inset-0 bg-reel-red" style={{ clipPath: `circle(${red * 150}vmax at 50% 50%)`, transform: `translateY(${-out * 100}%)` }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-8" style={{ transform: `translateY(${-lift * 38}vh)`, opacity: 1 - seg(p, 0.52, 0.58) }}>
            <p className="max-w-[20ch] px-4 text-center text-2xl font-black leading-tight text-reel-paper md:text-5xl"
              style={{ transform: `translateY(${(1 - intro) * 60}px)`, opacity: intro }}>
              I'm Mohamed — a creative developer, video editor &amp; graphic designer
              <span className="mt-2 block">based in <span className="ml-1 inline-block rounded-md border-2 border-reel-ink bg-reel-yellow px-2 py-0.5 text-reel-ink shadow-[3px_3px_0_hsl(var(--reel-ink))]"
                style={{ transform: `scale(${egypt}) rotate(-3deg)` }}>Egypt</span></span>
            </p>
            <div className="w-full" style={{ transform: `translateX(${(1 - tick) * 100}%)` }}><Ticker /></div>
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
