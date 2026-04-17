import { useEffect, useState } from "react";

interface IntroProps {
  onComplete: () => void;
}

const Intro = ({ onComplete }: IntroProps) => {
  const [stage, setStage] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 400),
      setTimeout(() => setStage(2), 1400),
      setTimeout(() => setStage(3), 2400),
      setTimeout(() => setExiting(true), 3400),
      setTimeout(() => onComplete(), 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const word1 = "YOUSSEF";
  const word2 = "SALAMA";

  return (
    <div
      className={`fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center overflow-hidden transition-all duration-700 ${
        exiting ? "opacity-0 scale-110" : "opacity-100 scale-100"
      }`}
    >
      {/* Top counter */}
      <div className="absolute top-8 left-8 font-mono-tech text-xs text-muted-foreground tracking-[0.3em]">
        <span className="text-primary">●</span> LOADING / 2026
      </div>

      <div className="absolute top-8 right-8 font-mono-tech text-xs text-muted-foreground tracking-[0.3em]">
        PORTFOLIO V.4.0
      </div>

      {/* Hand-drawn intro text */}
      <div className="text-center space-y-2 px-4">
        <p
          className={`font-handwritten text-3xl md:text-5xl text-primary transition-all duration-700 ${
            stage >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transform: "rotate(-3deg)" }}
        >
          this is
        </p>

        {/* Big name reveal */}
        <h1 className="font-display text-6xl md:text-9xl lg:text-[10rem] text-foreground overflow-hidden">
          <span className="block overflow-hidden">
            {word1.split("").map((letter, i) => (
              <span
                key={i}
                className="animate-letter"
                style={{
                  animationDelay: stage >= 2 ? `${i * 60}ms` : "9999s",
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
                className="animate-letter"
                style={{
                  animationDelay: stage >= 2 ? `${(word1.length + i) * 60}ms` : "9999s",
                  opacity: stage >= 2 ? undefined : 0,
                }}
              >
                {letter}
              </span>
            ))}
          </span>
        </h1>

        <p
          className={`font-handwritten text-2xl md:text-4xl text-primary pt-2 transition-all duration-700 ${
            stage >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transform: "rotate(-2deg)" }}
        >
          AI Products Expert
        </p>
      </div>

      {/* Bottom progress line */}
      <div className="absolute bottom-12 left-0 right-0 px-8">
        <div className="max-w-md mx-auto">
          <div className="h-px bg-border overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-[3500ms] ease-out"
              style={{ width: stage >= 1 ? "100%" : "0%" }}
            />
          </div>
          <p className="font-mono-tech text-[10px] text-muted-foreground tracking-[0.3em] mt-3 text-center">
            INITIALIZING EXPERIENCE
          </p>
        </div>
      </div>

      {/* Dot grid decoration */}
      <div className="absolute bottom-20 left-12 w-20 h-20 dot-grid opacity-40" />
      <div className="absolute top-20 right-12 w-20 h-20 dot-grid opacity-40" />
    </div>
  );
};

export default Intro;
