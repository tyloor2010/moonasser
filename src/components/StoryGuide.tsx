import { useEffect, useState } from "react";
import { Compass, ChevronRight, ChevronLeft, X, MapPin } from "lucide-react";
import { unlockAudio, playClick, playBlip, playWhoosh } from "@/lib/sfx";
import mascot from "@/assets/youssef-mascot.png";

/**
 * StoryGuide — a friendly narrator that walks visitors through the portfolio
 * chapter by chapter, like a guided tour through a story.
 */

type Stop = {
  id: string;
  chapter: string;
  title: string;
  line: string;
};

const STOPS: Stop[] = [
  {
    id: "home",
    chapter: "Prologue",
    title: "أهلاً بيك 👋",
    line: "أنا Y، دليلك في الرحلة دي. هنمشي سوا في حكاية يوسف من الأول للآخر. مستعد؟",
  },
  {
    id: "about",
    chapter: "Chapter 1 — The Origin",
    title: "البداية",
    line: "هنا اتولدت القصة. فضول، ألعاب، أكواد… كل حاجة اتجمعت لتصنع AI Engineer.",
  },
  {
    id: "skills",
    chapter: "Chapter 2 — The Arsenal",
    title: "الترسانة",
    line: "Unity, Python, TensorFlow, Unreal… الأدوات اللي بيبني بيها العوالم والأنظمة الذكية.",
  },
  {
    id: "projects",
    chapter: "Chapter 3 — The Creations",
    title: "الإبداعات",
    line: "كل مشروع له حكاية. شوف X Zen, Sider Dev, VitaRing وغيرهم.",
  },
  {
    id: "timeline",
    chapter: "Chapter 5 — The Journey",
    title: "الرحلة",
    line: "محطات، إنجازات، ومركز ثاني في بطولة Abu Dhabi FC 25 🎮",
  },
  {
    id: "contact",
    chapter: "Epilogue",
    title: "اكتب الفصل الجاي معاه",
    line: "لو الحكاية عجبتك، يلا نبدأ مشروعك سوا. ابعتله رسالة دلوقتي.",
  },
];

const STORAGE_KEY = "story-guide-seen-v2";

const StoryGuide = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [pulse, setPulse] = useState(false);
  const [typed, setTyped] = useState("");

  // First-time auto-open
  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = localStorage.getItem(STORAGE_KEY);
    if (!seen) {
      const t = setTimeout(() => {
        setPulse(true);
        setOpen(true);
        localStorage.setItem(STORAGE_KEY, "1");
      }, 4000);
      return () => clearTimeout(t);
    }
  }, []);

  // Typewriter effect for the current stop's line
  const stop = STOPS[step];
  useEffect(() => {
    if (!open) return;
    setTyped("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(stop.line.slice(0, i));
      // Soft typewriter blip every few characters
      if (i % 3 === 0) playBlip();
      if (i >= stop.line.length) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, [step, open, stop.line]);

  const isLast = step === STOPS.length - 1;
  const isFirst = step === 0;

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const next = () => {
    playClick();
    if (isLast) {
      setOpen(false);
      setStep(0);
      return;
    }
    const nextStep = step + 1;
    setStep(nextStep);
    goTo(STOPS[nextStep].id);
  };

  const prev = () => {
    if (isFirst) return;
    playClick();
    const prevStep = step - 1;
    setStep(prevStep);
    goTo(STOPS[prevStep].id);
  };

  const start = () => {
    unlockAudio();
    playWhoosh(0.7);
    setOpen(true);
    setStep(0);
    setPulse(false);
  };

  return (
    <>
      {/* Spotlight backdrop while tour is open */}
      <div
        className={`fixed inset-0 z-30 pointer-events-none transition-opacity duration-700 ease-out ${
          open ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(circle at 85% 80%, transparent 0%, transparent 22%, hsl(var(--background) / 0.55) 60%)",
        }}
      />

      {/* Floating mascot launcher with pulsing ring */}
      <div className="fixed bottom-44 right-6 z-40">
        <button
          onClick={open ? () => setOpen(false) : start}
          aria-label="Open story guide"
          className={`relative w-16 h-16 rounded-full bg-card border-2 border-primary/40 text-primary shadow-[0_15px_40px_-10px_hsl(var(--primary)/0.6)] flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 overflow-hidden ${
            !open ? "animate-ring" : ""
          }`}
        >
          {open ? (
            <X className="w-5 h-5 transition-transform duration-500" />
          ) : (
            <img
              src={mascot}
              alt="Youssef mascot guide"
              width={64}
              height={64}
              loading="lazy"
              className="w-full h-full object-cover scale-110"
            />
          )}
        </button>
        {pulse && !open && (
          <span className="absolute -top-1 -left-1 bg-primary text-primary-foreground text-[9px] font-mono-tech px-1.5 py-0.5 rounded-full tracking-wider animate-pulse">
            TOUR
          </span>
        )}
      </div>

      {/* Tour bubble — slow elegant entrance */}
      <div
        className={`fixed bottom-64 right-6 z-40 w-[min(360px,calc(100vw-3rem))] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-6 scale-95 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="px-5 pt-4 pb-3 flex items-start gap-3 border-b border-border bg-gradient-to-br from-primary/5 to-transparent">
          <div className="relative shrink-0">
            <div className="w-12 h-12 rounded-full bg-primary/15 overflow-hidden border border-primary/30">
              <img
                src={mascot}
                alt="Youssef mascot"
                width={48}
                height={48}
                loading="lazy"
                className="w-full h-full object-cover scale-110"
              />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[hsl(var(--available-green))] rounded-full border-2 border-card" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-mono-tech text-[10px] tracking-[0.25em] text-muted-foreground uppercase flex items-center gap-1.5">
              <MapPin className="w-3 h-3" />
              {stop.chapter}
            </p>
            <p className="font-display text-lg text-foreground leading-tight mt-0.5">
              {stop.title}
            </p>
          </div>
        </div>

        {/* Body — typewriter line */}
        <div className="px-5 py-4 min-h-[80px]">
          <p className="text-sm text-foreground/90 leading-relaxed">
            {typed}
            <span className="animate-blink text-primary">|</span>
          </p>
        </div>

        {/* Progress dots */}
        <div className="px-5 pb-3 flex items-center gap-1.5">
          {STOPS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setStep(i);
                goTo(STOPS[i].id);
              }}
              aria-label={`Go to step ${i + 1}`}
              className={`h-1 rounded-full transition-all duration-500 ease-out ${
                i === step
                  ? "w-8 bg-primary"
                  : i < step
                  ? "w-1.5 bg-primary/40 hover:bg-primary/70"
                  : "w-1.5 bg-border hover:bg-muted-foreground/40"
              }`}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="px-3 pb-3 flex items-center gap-2">
          <button
            onClick={prev}
            disabled={isFirst}
            aria-label="Previous"
            className="w-9 h-9 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-500"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="flex-1 text-xs text-muted-foreground hover:text-foreground py-2 rounded-lg transition-colors duration-500"
          >
            تخطي الجولة
          </button>
          <button
            onClick={next}
            className="flex items-center gap-1.5 bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-full hover:scale-105 transition-all duration-500 shadow-[0_8px_20px_-8px_hsl(var(--primary)/0.6)]"
          >
            {isLast ? "خلصنا ✨" : "التالي"}
            {!isLast && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </>
  );
};

export default StoryGuide;
