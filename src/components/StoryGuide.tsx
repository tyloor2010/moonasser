import { useEffect, useState } from "react";
import { Compass, ChevronRight, X, Sparkles } from "lucide-react";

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
    line: "أنا Y، دليلك في القصة دي. هنمشي سوا في رحلة يوسف من البداية. مستعد؟",
  },
  {
    id: "about",
    chapter: "Chapter 1 — The Origin",
    title: "البداية",
    line: "هنا بدأت القصة. فضول، ألعاب، وأكواد… كل حاجة اتجمعت لتصنع AI Engineer.",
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

const STORAGE_KEY = "story-guide-seen-v1";

const StoryGuide = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [pulse, setPulse] = useState(false);

  // Auto-open the first time, after a short delay
  useEffect(() => {
    const seen = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : "1";
    if (!seen) {
      const t = setTimeout(() => {
        setOpen(true);
        setPulse(true);
        localStorage.setItem(STORAGE_KEY, "1");
      }, 2800);
      return () => clearTimeout(t);
    }
  }, []);

  const stop = STOPS[step];
  const isLast = step === STOPS.length - 1;

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const next = () => {
    if (isLast) {
      setOpen(false);
      setStep(0);
      return;
    }
    const nextStep = step + 1;
    setStep(nextStep);
    goTo(STOPS[nextStep].id);
  };

  const start = () => {
    setOpen(true);
    setStep(0);
    setPulse(false);
  };

  return (
    <>
      {/* Floating compass launcher */}
      <button
        onClick={open ? () => setOpen(false) : start}
        aria-label="Open story guide"
        className={`fixed bottom-44 right-6 z-40 w-14 h-14 rounded-full bg-card border border-border text-primary shadow-[0_15px_40px_-10px_hsl(var(--primary)/0.5)] flex items-center justify-center hover:scale-110 transition-transform ${
          pulse && !open ? "animate-pulse" : ""
        }`}
      >
        {open ? <X className="w-5 h-5" /> : <Compass className="w-6 h-6" />}
      </button>

      {/* Tour bubble */}
      {open && (
        <div className="fixed bottom-64 right-6 z-40 w-[min(340px,calc(100vw-3rem))] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="px-5 pt-4 pb-2 flex items-start gap-3 border-b border-border">
            <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center text-primary shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-mono-tech text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                {stop.chapter}
              </p>
              <p className="font-display text-lg text-foreground leading-tight mt-0.5">
                {stop.title}
              </p>
            </div>
          </div>

          {/* Body */}
          <div className="px-5 py-4">
            <p className="text-sm text-foreground/90 leading-relaxed">{stop.line}</p>
          </div>

          {/* Progress dots */}
          <div className="px-5 pb-3 flex items-center gap-1.5">
            {STOPS.map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all ${
                  i === step ? "w-6 bg-primary" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </div>

          {/* Footer */}
          <div className="px-3 pb-3 flex items-center gap-2">
            <button
              onClick={() => setOpen(false)}
              className="flex-1 text-xs text-muted-foreground hover:text-foreground py-2 rounded-lg transition-colors"
            >
              تخطي
            </button>
            <button
              onClick={next}
              className="flex items-center gap-1.5 bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-full hover:scale-105 transition-transform"
            >
              {isLast ? "خلصنا" : "التالي"}
              {!isLast && <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default StoryGuide;
