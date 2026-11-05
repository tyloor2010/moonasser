import { useEffect, useState } from "react";
import { unlockAudio, playWhoosh, playClick } from "@/lib/sfx";

interface IntroProps {
  onComplete: () => void;
}

/** Auto-playing entrance copied from Mohamed's preview video. ~8s, tap to skip. */
const words = ["code", "AI", "design", "video", "robotics", "C++", "web", "games", "motion", "SAT", "brand", "edit"];
const ticker = ["C++", "AI", "WEB DEV", "ROBOTICS", "UNITY GAMES", "VIDEO", "DESIGN", "MOTION"];
const tags = ["Students", "SAT Learners", "Schools", "Robotics Teams", "Startups", "Brands", "Game Developers", "AI Builders", "Video Editors"];

const Intro = ({ onComplete }: IntroProps) => {
  const [stage, setStage] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    unlockAudio();
    const at = [
      [700, () => setStage(1)],                       // hello small
      [1500, () => { setStage(2); playWhoosh(0.6); }], // hello huge
      [2300, () => { setStage(3); playWhoosh(0.9); }], // red: I'm Mohamed + ticker
      [4100, () => { setStage(4); playClick(); }],     // not just another PARTNER
      [5500, () => { setStage(5); playWhoosh(0.7); }], // I help + tags
      [7900, () => setExiting(true)],
      [8500, onComplete],
    ] as const;
    const timers = at.map(([ms, fn]) => setTimeout(fn, ms));
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const skip = () => { setExiting(true); setTimeout(onComplete, 400); };
  const red = stage === 3 || stage === 4;

  return (
    <div onClick={skip} role="presentation"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden font-reel transition-[opacity,background-color] duration-500 ${red ? "bg-reel-red" : "bg-reel-paper"} ${exiting ? "opacity-0" : "opacity-100"}`}>

      {/* 0: scattered words converge */}
      {stage === 0 && words.map((w, i) => (
        <span key={w} className="intro-converge absolute text-[10px] text-reel-ink/50 md:text-xs"
          style={{ "--x": `${((i * 37) % 80) - 40}vw`, "--y": `${((i * 53) % 60) - 30}vh`, "--r": `${(i % 5) * 9 - 18}deg`, animationDelay: `${i * 25}ms` } as React.CSSProperties}>{w}</span>
      ))}

      {/* 1-2: hello grows */}
      {(stage === 1 || stage === 2) && (
        <h1 className={`font-black tracking-tight text-reel-ink transition-all duration-700 ease-[cubic-bezier(.2,1.3,.4,1)] ${stage === 2 ? "text-[26vw] md:text-[18vw] text-reel-ink/70" : "text-3xl md:text-5xl"}`}>hello</h1>
      )}

      {/* 3: intro line + ticker */}
      {stage === 3 && (
        <div className="flex w-full flex-col items-center gap-6">
          <p className="intro-rise max-w-[22ch] px-4 text-center text-xl font-bold leading-tight text-reel-paper md:text-3xl">
            I'm Mohamed — a creative developer, video editor &amp; graphic designer
            <span className="mt-2 block">based in <span className="intro-pop ml-1 inline-block -rotate-3 rounded bg-reel-yellow px-2 py-0.5 text-reel-ink shadow-md">Egypt</span></span>
          </p>
          <div className="intro-rise w-full overflow-hidden bg-reel-ink py-2" style={{ animationDelay: "300ms" }}>
            <div className="intro-ticker flex w-max gap-6 whitespace-nowrap text-xs font-bold text-reel-paper md:text-sm">
              {[...ticker, ...ticker, ...ticker].map((t, i) => <span key={i}>{t} <span className="text-reel-red">✦</span></span>)}
            </div>
          </div>
        </div>
      )}

      {/* 4: not just another your PARTNER */}
      {stage === 4 && (
        <div className="flex flex-col items-center gap-2">
          <p className="intro-rise text-2xl font-bold text-reel-paper md:text-4xl">not just another</p>
          <div className="intro-slam relative rounded-md border-2 border-reel-ink bg-reel-paper px-5 py-1.5 shadow-[4px_4px_0_hsl(var(--reel-ink))]">
            <span className="absolute -top-4 left-0 text-[10px] font-bold text-reel-paper md:text-xs">YOUR</span>
            <span className="font-reel-display text-2xl text-[hsl(220_80%_45%)] md:text-4xl">PARTNER</span>
          </div>
        </div>
      )}

      {/* 5: I help + tags drop in */}
      {stage === 5 && (
        <div className="flex items-start gap-3 px-4">
          <span className="intro-rise pt-1 text-2xl font-bold text-reel-ink md:text-4xl">I help</span>
          <div className="grid max-w-[60vw] grid-cols-3 gap-1.5 md:gap-2.5">
            {tags.map((t, i) => (
              <span key={t} className="intro-drop rounded border-2 border-reel-ink bg-reel-yellow px-2 py-1 text-center text-[10px] font-bold leading-tight text-reel-ink shadow-[2px_2px_0_hsl(var(--reel-ink))] md:text-sm"
                style={{ animationDelay: `${150 + i * 170}ms`, "--r": `${(i % 3) * 3 - 3}deg` } as React.CSSProperties}>{t}</span>
            ))}
          </div>
        </div>
      )}

      <span className="absolute bottom-5 text-[10px] text-reel-ink/40">tap to skip</span>
    </div>
  );
};

export default Intro;
