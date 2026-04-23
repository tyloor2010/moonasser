import { Home, Brain, Briefcase, FileText, Mail } from "lucide-react";
import profileImg from "@/assets/profile-studio.png";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import Avatar3D from "./Avatar3D";

const Hero = () => {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      const now = new Date();
      const offset = -now.getTimezoneOffset() / 60;
      const sign = offset >= 0 ? "+" : "";
      setTime(`UTC${sign}${offset}:00`);
    };
    updateTime();
    const id = setInterval(updateTime, 60000);
    return () => clearInterval(id);
  }, []);

  const dockItems = [
    { icon: Home, label: "Home", href: "#home" },
    { icon: Brain, label: "AI Skills", href: "#skills" },
    { icon: Briefcase, label: "Projects", href: "#projects" },
    { icon: FileText, label: "About", href: "#about" },
    { icon: Mail, label: "Contact", href: "#contact" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Top status bar */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.3em] text-muted-foreground z-20">
        <span>● PORTFOLIO / 2026</span>
        <span className="hidden md:inline">SCROLL TO EXPLORE ↓</span>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 pt-20 pb-32">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* LEFT: Massive typography (shifted right so it doesn't collide with photo) */}
          <div className="lg:col-span-7 space-y-2 lg:pl-12 xl:pl-20">
            {/* Hand-drawn "THIS IS" */}
            <div
              className={`transition-all duration-1000 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <span
                className="font-handwritten text-3xl md:text-5xl text-primary inline-block"
                style={{ transform: "rotate(-3deg)" }}
              >
                this is
              </span>
            </div>

            {/* Massive name */}
            <h1
              className={`font-display text-6xl md:text-8xl lg:text-[9rem] text-foreground transition-all duration-1000 delay-200 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <span className="block">YOUSSEF</span>
              <span className="block">SALAMA</span>
            </h1>

            {/* Hand-drawn role */}
            <div
              className={`pt-2 transition-all duration-1000 delay-500 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <span
                className="font-handwritten text-2xl md:text-4xl text-primary inline-block"
                style={{ transform: "rotate(-2deg)" }}
              >
                AI Engineer
              </span>
            </div>

            {/* Status pills */}
            <div
              className={`flex flex-wrap items-center gap-3 pt-8 transition-all duration-1000 delay-700 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <div className="flex items-center gap-2 bg-card border border-border rounded-full px-5 py-2.5">
                <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(var(--available-green))] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(var(--available-green))]" />
                </span>
                <span className="text-sm font-medium text-foreground">Available</span>
              </div>

              <div className="bg-card border border-border rounded-full px-5 py-2.5">
                <span className="font-mono-tech text-sm text-foreground">{time || "UTC+02:00"}</span>
              </div>

              <div className="hidden md:block bg-card border border-border rounded-full px-5 py-2.5">
                <span className="font-mono-tech text-sm text-muted-foreground">
                  AI Engineer · Game Dev · Storyteller
                </span>
              </div>
            </div>

            {/* Animated pulsing dot grid */}
            <div className="hidden lg:block absolute bottom-32 left-6 w-32 h-20 dot-grid-live" />
          </div>

          {/* RIGHT: Photo card with frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              className={`relative transition-all duration-1000 delay-300 ${
                mounted ? "opacity-100 translate-y-0 rotate-0" : "opacity-0 translate-y-12 rotate-3"
              }`}
            >
              {/* Frame brackets */}
              <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-primary/60 rounded-tl-2xl" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-primary/60 rounded-br-2xl" />

              {/* Side numbers */}
              <div className="absolute -left-10 top-1/2 -translate-y-1/2 font-mono-tech text-xs text-muted-foreground tracking-[0.3em] [writing-mode:vertical-rl] rotate-180">
                4.0
              </div>
              <div className="absolute -right-10 bottom-0 font-mono-tech text-xs text-muted-foreground tracking-[0.3em] [writing-mode:vertical-rl]">
                5.0
              </div>

              {/* Photo */}
              <div className="relative w-80 h-[26rem] md:w-96 md:h-[32rem] lg:w-[26rem] lg:h-[34rem] rounded-2xl overflow-hidden bg-card border border-border animate-float">
                <img
                  src={profileImg}
                  alt="Youssef Salama in his studio"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>

              {/* Floating tag */}
              <div className="absolute -top-3 -right-3 bg-primary text-primary-foreground font-mono-tech text-[10px] tracking-widest px-3 py-1.5 rounded-full z-10">
                CHAPTER 01
              </div>

              {/* Interactive 3D avatar floating in corner — drag to spin */}
              <div className="absolute -bottom-10 -left-16 md:-bottom-14 md:-left-24 w-44 h-44 md:w-56 md:h-56 z-20 pointer-events-auto">
                <Avatar3D className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating dock */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
        <div className="dock-shadow bg-card/90 backdrop-blur-xl rounded-full px-3 py-3 flex items-center gap-1">
          {dockItems.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-11 h-11 rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all hover:scale-110"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
          <div className="w-px h-6 bg-border mx-1" />
          <ThemeToggle />
        </div>
      </div>
    </section>
  );
};

export default Hero;
