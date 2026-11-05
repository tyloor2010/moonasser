import { useEffect, useRef, useState } from "react";
import photo from "@/assets/mohamed-avatar.webp";

/**
 * Scroll-driven kinetic intro. A tall track pins a full-screen stage;
 * scroll progress (0..1) drives each scene with transform/opacity only.
 */
const SCENES = 11;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// local progress of scene i (0..1), plus visibility
const local = (p: number, i: number) => clamp(p * SCENES - i);
const on = (p: number, i: number, span = 1) => p * SCENES >= i && p * SCENES < i + span;

const scatter = [
  { w: "not", x: -38, y: -30, r: -14 },
  { w: "ur", x: 30, y: -36, r: 10 },
  { w: "average", x: -30, y: 28, r: 8 },
  { w: "motion", x: 34, y: 22, r: -12, red: true },
  { w: "design", x: 4, y: -40, r: 16, red: true },
  { w: "guy", x: 8, y: 36, r: -8 },
];
const roles = ["motion", "visual", "graphic"];
const tags = ["Youtubers", "Brands", "Creators", "Influencers"];

const Showreel = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      setP(clamp(-r.top / total, 0, 0.9999));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const t = (i: number) => local(p, i);
  const bg =
    on(p, 4) ? "bg-reel-ink" : on(p, 5) ? "bg-reel-red" : on(p, 10) && t(10) > 0.7 ? "bg-reel-dark" : "bg-reel-paper";

  return (
    <section id="home" ref={ref} className="relative" style={{ height: `${SCENES * 100}vh` }} aria-label="Intro">
      <div className={`sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden transition-colors duration-500 ${bg}`}>
        <div className="relative font-reel text-reel-ink">

          {/* 0-1: sentence then scatter */}
          {(on(p, 0, 2)) && (
            <div className="relative flex gap-2 text-lg sm:text-2xl md:text-3xl">
              {scatter.map((s, k) => {
                const e = t(1) * (1 - t(1) * 0.15);
                return (
                  <span key={k} className={`inline-block will-change-transform ${s.red ? "text-reel-red" : ""}`}
                    style={{ transform: `translate(${s.x * e}vw, ${s.y * e}vh) rotate(${s.r * e}deg)`, opacity: 1 - t(1) * 0.8, filter: `blur(${t(1) * 2}px)` }}>
                    {s.w}
                  </span>
                );
              })}
            </div>
          )}

          {/* 2: hello */}
          {on(p, 2) && (
            <p className="text-2xl md:text-4xl" style={{ opacity: Math.sin(t(2) * Math.PI) * 1.4, letterSpacing: `${(1 - t(2)) * 0.5}em` }}>hello</p>
          )}

          {/* 3: i am */}
          {on(p, 3) && (
            <p className="text-2xl md:text-4xl" style={{ opacity: clamp(t(3) * 3), transform: `scale(${1 + t(3) * 0.4})` }}>i am</p>
          )}

          {/* 4: window with photo + name */}
          {on(p, 4) && (
            <div className="flex items-center gap-3 md:gap-8">
              <span className="font-semibold text-reel-paper text-sm md:text-2xl" style={{ transform: `translateX(${(1 - clamp(t(4) * 3)) * -40}px)`, opacity: clamp(t(4) * 3) }}>Mohamed</span>
              <div className="overflow-hidden rounded-xl bg-reel-paper shadow-2xl" style={{ transform: `scale(${0.6 + clamp(t(4) * 2.5) * 0.4}) rotate(${(1 - clamp(t(4) * 2.5)) * -6}deg)` }}>
                <div className="flex gap-1.5 bg-reel-chrome px-3 py-2">
                  <i className="h-2.5 w-2.5 rounded-full bg-reel-red" /><i className="h-2.5 w-2.5 rounded-full bg-reel-yellow" /><i className="h-2.5 w-2.5 rounded-full bg-reel-green" />
                </div>
                <img src={photo} alt="Mohamed Nasser" className="h-[34vw] max-h-[340px] w-[44vw] max-w-[440px] object-cover" style={{ transform: `scale(${1.15 - t(4) * 0.15})` }} />
              </div>
              <span className="font-semibold text-reel-red text-sm md:text-2xl" style={{ transform: `translateX(${(1 - clamp(t(4) * 3)) * 40}px)`, opacity: clamp(t(4) * 3) }}>Nasser</span>
            </div>
          )}

          {/* 5: red, window shrinks to pill → your PARTNER */}
          {on(p, 5) && (
            <div className="flex flex-col items-start">
              <span className="text-xs text-reel-paper md:text-base" style={{ opacity: clamp(t(5) * 3 - 1) }}>your</span>
              <div className="overflow-hidden rounded-lg bg-reel-paper px-4 py-1.5 shadow-xl transition-none"
                style={{ transform: `scale(${1 + (1 - clamp(t(5) * 2)) * 2})` }}>
                {t(5) < 0.35
                  ? <img src={photo} alt="" className="h-8 w-24 object-cover md:h-10 md:w-32" />
                  : <span className="font-reel-display text-xl text-reel-ink md:text-4xl">PARTNER</span>}
              </div>
            </div>
          )}

          {/* 6: motion/visual/graphic designer */}
          {on(p, 6) && (() => {
            const idx = Math.min(2, Math.floor(t(6) * 3));
            const f = (t(6) * 3) % 1;
            return (
              <p className="flex items-baseline gap-3 text-xl md:text-4xl">
                <span key={idx} className="inline-block font-bold" style={{ transform: `translateY(${f < 0.15 ? (0.15 - f) * 120 : 0}px) rotate(${f < 0.15 ? (0.15 - f) * -40 : 0}deg)`, opacity: f < 0.15 ? f / 0.15 : 1 }}>{roles[idx]}</span>
                <span className="text-reel-red">designer</span>
              </p>
            );
          })()}

          {/* 7: based in */}
          {on(p, 7) && (
            <p className="text-xl md:text-3xl" style={{ transform: `rotate(${(1 - clamp(t(7) * 3)) * -8}deg) translateY(${(1 - clamp(t(7) * 3)) * 20}px)` }}>based in</p>
          )}

          {/* 8: EGYPT collage */}
          {on(p, 8) && (
            <div className="fixed inset-0" style={{ transform: `scale(${1.25 - clamp(t(8) * 2) * 0.25})` }}>
              <div className="absolute inset-0 flex flex-col">
                <div className="flex-1 bg-reel-red" /><div className="flex-1 bg-reel-paper" /><div className="flex-1 bg-reel-ink" />
              </div>
              <h2 className="absolute left-1/2 top-[22%] -translate-x-1/2 font-reel-display text-[22vw] leading-none text-reel-red md:text-[16vw]"
                style={{ WebkitTextStroke: "4px hsl(var(--reel-paper))", transform: `translateX(-50%) scale(${0.5 + clamp(t(8) * 3) * 0.5}) rotate(-3deg)` }}>EGYPT</h2>
              {[["🗿", 8, 30, -12], ["🐫", 72, 18, 10], ["🔺", 10, 70, 0], ["🔺", 22, 74, 0], ["🕌", 45, 66, -6], ["🛺", 76, 68, 8], ["☀️", 85, 8, 0], ["🏺", 60, 82, 14]].map(([e, x, y, r], k) => (
                <span key={k} className="absolute text-[12vw] drop-shadow-xl md:text-[8vw]"
                  style={{ left: `${x}%`, top: `${y}%`, transform: `scale(${clamp(t(8) * 4 - k * 0.3)}) rotate(${r}deg)` }}>{e}</span>
              ))}
            </div>
          )}

          {/* 9: I help + tag stack */}
          {on(p, 9) && (() => {
            const n = Math.min(3, Math.floor(t(9) * 4));
            return (
              <div className="flex items-start gap-3 text-2xl md:text-5xl">
                <span>I help</span>
                <div className="relative">
                  {tags.slice(0, n + 1).map((tg, k) => {
                    const depth = n - k;
                    return (
                      <span key={tg} className="absolute left-0 top-0 whitespace-nowrap rounded-md bg-reel-yellow px-3 py-1 shadow-lg"
                        style={{ transform: `translateY(${depth * 0.9}em) rotate(${depth * 18}deg)`, transformOrigin: "left top", zIndex: 10 - depth, opacity: depth > 2 ? 0 : 1, transition: "transform .4s cubic-bezier(.2,1.4,.4,1)" }}>{tg}</span>
                    );
                  })}
                  <span className="invisible px-3 py-1">Influencers</span>
                </div>
              </div>
            );
          })()}

          {/* 10: so... / let's create / DM me now */}
          {on(p, 10) && (
            <div className="text-center text-base md:text-2xl">
              {t(10) < 0.3 && <p>so{".".repeat(1 + Math.floor(t(10) * 10) % 3)}</p>}
              {t(10) >= 0.3 && t(10) < 0.7 && <p>Let's create something{t(10) > 0.45 && <span className="text-reel-red"> people won't forget.</span>}</p>}
              {t(10) >= 0.7 && (
                <a href="#contact" className="inline-block rounded-full border border-reel-paper/40 px-6 py-3 text-reel-paper transition-transform hover:scale-105">DM me now</a>
              )}
            </div>
          )}
        </div>

        {p < 0.02 && <span className="absolute bottom-6 animate-bounce text-xs text-reel-ink/60">scroll ↓</span>}
      </div>
    </section>
  );
};

export default Showreel;
