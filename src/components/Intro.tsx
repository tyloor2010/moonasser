import { useEffect, useState } from "react";
import { unlockAudio, playWhoosh, playBoom, playClick, playAmbient } from "@/lib/sfx";

interface IntroProps {
  onComplete: () => void;
}

const Intro = ({ onComplete }: IntroProps) => {
  const [stage, setStage] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    unlockAudio();
    const stopAmbient = playAmbient();

    // Cinematic, slower pacing — synced with SFX cues
    const timers = [
      setTimeout(() => { setStage(1); playWhoosh(0.9); }, 600),
      setTimeout(() => { setStage(2); playBoom(); }, 1800),
      setTimeout(() => { setStage(3); playWhoosh(0.6); }, 3600),
      setTimeout(() => { setStage(4); playClick(); }, 4800),
      setTimeout(() => { setExiting(true); playWhoosh(1.4); }, 5800),
      setTimeout(() => { stopAmbient(); onComplete(); }, 6800),
    ];

    // Animated progress counter
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 4;
        return next >= 100 ? 100 : next;
      });
    }, 90);

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(interval);
      stopAmbient();
    };
  }, [onComplete]);

  const word1 = "MOHAMED";
  const word2 = "NASSER";

  return (
    <div
      className={`fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? "opacity-0 scale-105 blur-md" : "opacity-100 scale-100 blur-0"
      }`}
    >
      {/* Animated scanning line — cinematic AI feel */}
      <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent animate-scan pointer-events-none" />

      {/* Live pulsing dot grid corners */}
      <div className="absolute top-16 left-12 w-24 h-24 dot-grid-live" />
      <div className="absolute bottom-24 right-12 w-24 h-24 dot-grid-live" />

      {/* Top counter */}
      <div className="absolute top-8 left-8 max-sm:right-16 font-mono-tech text-[10px] sm:text-xs text-muted-foreground tracking-[0.18em] sm:tracking-[0.3em] flex items-center gap-2 whitespace-nowrap overflow-hidden">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
        </span>
        BOOTING / 2026
      </div>

      <div className="hidden sm:block absolute top-8 right-20 font-mono-tech text-xs text-muted-foreground tracking-[0.3em]">
        PORTFOLIO V.4.0
      </div>

      {/* Center content */}
      <div className="text-center space-y-3 px-4 relative">
        {/* "this is" */}
        <p
          className={`font-handwritten text-3xl md:text-5xl text-primary transition-all duration-1000 ease-out ${
            stage >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transform: stage >= 1 ? "rotate(-3deg)" : "rotate(-3deg) translateY(2rem)" }}
        >
          this is
        </p>

        {/* Big name reveal — letters with blur+rise */}
        <h1 className="font-display text-6xl md:text-9xl lg:text-[10rem] text-foreground overflow-hidden leading-[0.85]">
          <span className="block overflow-hidden">
            {word1.split("").map((letter, i) => (
              <span
                key={i}
                className="animate-letter inline-block"
                style={{
                  animationDelay: stage >= 2 ? `${i * 90}ms` : "9999s",
                  opacity: stage >= 2 ? undefined : 0,
                }}
              >
                {letter}
              </span>
            ))}
          </span>
          <span className="block overflow-hidden">
            {word2.split("").map((letter, i) => (
              <span
                key={i}
                className="animate-letter inline-block"
                style={{
                  animationDelay: stage >= 2 ? `${(word1.length + i) * 90}ms` : "9999s",
                  opacity: stage >= 2 ? undefined : 0,
                }}
              >
                {letter}
              </span>
            ))}
          </span>
        </h1>

        {/* Role with underline draw */}
        <div className="pt-4 inline-block">
          <p
            className={`font-handwritten text-2xl md:text-4xl text-primary transition-all duration-1000 ease-out ${
              stage >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transform: "rotate(-2deg)" }}
          >
            Future Tech Builder
          </p>
          <div
            className={`h-0.5 bg-primary mt-1 mx-auto ${stage >= 3 ? "animate-draw" : "scale-x-0"}`}
            style={{ width: "70%" }}
          />
        </div>

        {/* Enter hint */}
        <p
          className={`font-mono-tech text-[10px] tracking-[0.4em] text-muted-foreground pt-8 transition-opacity duration-1000 ${
            stage >= 4 ? "opacity-100" : "opacity-0"
          }`}
        >
          ENTERING THE STORY<span className="animate-blink">_</span>
        </p>
      </div>

      {/* Bottom progress bar with live counter */}
      <div className="absolute bottom-12 left-0 right-0 px-8">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.3em] text-muted-foreground mb-2">
            <span>LOADING ASSETS</span>
            <span className="text-primary">{Math.floor(progress).toString().padStart(3, "0")}%</span>
          </div>
          <div className="h-px bg-border overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="font-mono-tech text-[10px] text-muted-foreground tracking-[0.3em] mt-3 text-center">
            INITIALIZING EXPERIENCE
          </p>
        </div>
      </div>
    </div>
  );
};

export default Intro;
