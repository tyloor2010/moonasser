import Reveal from "./Reveal";

export const TICKER = ["C++", "AI", "WEB DEV", "ROBOTICS", "UNITY GAMES", "VIDEO", "DESIGN", "MOTION"];
const HELP = ["Students", "SAT Learners", "Schools", "Robotics Teams", "Startups", "Brands", "Game Developers", "AI Builders", "Video Editors"];

export const Ticker = () => (
  <div className="w-full overflow-hidden border-y-2 border-reel-ink bg-reel-ink py-2.5">
    <div className="intro-ticker flex w-max gap-8 whitespace-nowrap text-sm font-black text-reel-paper md:text-base">
      {[...TICKER, ...TICKER, ...TICKER].map((t, i) => <span key={i}>{t} <span className="text-reel-red">✦</span></span>)}
    </div>
  </div>
);

const SiteHero = () => (
  <>
    {/* hello */}
    <section id="top" className="flex min-h-[100svh] flex-col items-center justify-center bg-reel-paper px-4 pt-14 text-center font-reel">
      <h1 className="intro-rise text-[26vw] font-black leading-none tracking-tighter text-reel-ink md:text-[16vw]">hello</h1>
      <p className="intro-rise mt-4 text-sm text-reel-ink/60" style={{ animationDelay: "400ms" }}>scroll ↓</p>
    </section>

    {/* red: I'm Mohamed + ticker + partner */}
    <section className="flex min-h-[100svh] flex-col items-center justify-center gap-10 bg-reel-red py-20 font-reel">
      <Reveal className="max-w-[20ch] px-4 text-center text-3xl font-black leading-tight text-reel-paper md:text-6xl">
        I'm Mohamed — a creative developer, video editor &amp; graphic designer
        <span className="mt-3 block">based in <Reveal anim="intro-pop" delay={500} className="inline-block -rotate-3 rounded-md border-2 border-reel-ink bg-reel-yellow px-3 py-0.5 text-reel-ink shadow-[3px_3px_0_hsl(var(--reel-ink))]">Egypt</Reveal></span>
      </Reveal>
      <Ticker />
      <div className="flex flex-col items-center gap-2">
        <Reveal className="text-2xl font-bold text-reel-paper md:text-4xl">not just another</Reveal>
        <Reveal anim="intro-slam" className="relative rounded-md border-2 border-reel-ink bg-reel-paper px-6 py-2 shadow-[5px_5px_0_hsl(var(--reel-ink))]">
          <span className="absolute -top-5 left-0 text-xs font-bold text-reel-paper">YOUR</span>
          <span className="font-reel-display text-3xl text-[hsl(220_80%_45%)] md:text-6xl">PARTNER</span>
        </Reveal>
        <Reveal delay={300} className="mt-6 max-w-md px-6 text-center text-sm text-reel-paper/85 md:text-base">
          I sell digital products — websites, videos, motion graphics and creative designs. Good enough is never enough.
        </Reveal>
      </div>
    </section>

    {/* I help */}
    <section className="flex min-h-[80svh] items-center justify-center bg-reel-paper px-4 py-20 font-reel">
      <div className="flex flex-col items-start gap-5 md:flex-row">
        <Reveal className="text-4xl font-black text-reel-ink md:text-6xl">I help</Reveal>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:gap-3">
          {HELP.map((t, i) => (
            <Reveal key={t} anim="intro-drop" delay={i * 120}
              className="rounded-md border-2 border-reel-ink bg-reel-yellow px-3 py-2 text-center text-sm font-black text-reel-ink shadow-[3px_3px_0_hsl(var(--reel-ink))] md:text-lg"
              style={{ "--r": `${(i % 3) * 3 - 3}deg` } as React.CSSProperties}>{t}</Reveal>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default SiteHero;
