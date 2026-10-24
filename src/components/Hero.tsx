import { Home, Brain, Briefcase, FileText, Mail, MapPin } from "lucide-react";
import profileImg from "@/assets/mohamed-avatar.webp";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const Hero = () => {
  const [mounted, setMounted] = useState(false);
  const [clock, setClock] = useState("");

  useEffect(() => {
    setMounted(true);
    const updateClock = () => {
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Africa/Cairo",
        }).format(new Date())
      );
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const dockItems = [
    { icon: Home, label: "Home", href: "#home" },
    { icon: Brain, label: "Skills", href: "#skills" },
    { icon: Briefcase, label: "Projects", href: "#projects" },
    { icon: FileText, label: "About", href: "#chapter-1" },
    { icon: Mail, label: "Contact", href: "#contact" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >

      {/* Scroll cue — bottom right, clear of the nav bar and the floating dock */}
      <div className="hidden md:flex absolute bottom-10 left-8 items-center gap-2 font-mono-tech text-[10px] tracking-[0.3em] text-muted-foreground z-20">
        SCROLL TO EXPLORE <span className="animate-bounce">↓</span>
      </div>

      <div className="container mx-auto px-5 sm:px-6 md:px-12 relative z-10 pt-20 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 [&>*]:min-w-0 gap-8 items-center">
          {/* LEFT: Massive typography */}
          <div className="lg:col-span-7 space-y-2 lg:pl-12 xl:pl-20">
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
              className={`font-display text-[clamp(2.75rem,8.5vw,7.5rem)] leading-[0.95] text-foreground transition-all duration-1000 delay-200 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <span className="block">MOHAMED</span>
              <span className="block">NASSER</span>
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
                Future Tech Builder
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
                <span className="text-sm font-medium text-foreground">Learning & Building</span>
              </div>

              <div className="bg-card border border-border rounded-full px-5 py-2.5 flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="font-mono-tech text-sm text-muted-foreground tracking-[0.15em]">CAIRO</span>
                <span className="font-mono-tech text-sm text-foreground tabular-nums">{clock || "--:--:--"}</span>
              </div>

              <div className="hidden md:block bg-card border border-border rounded-full px-5 py-2.5">
                <span className="font-mono-tech text-sm text-foreground font-medium">
                  Selling Digital Products
                  <span className="text-primary"> · </span>Websites
                  <span className="text-primary"> · </span>Videos
                  <span className="text-primary"> · </span>Motion Graphics
                  <span className="text-primary"> · </span>Creative Design
                </span>
              </div>
            </div>

            {/* Animated pulsing dot grid */}
            <div className="hidden lg:block absolute bottom-32 left-6 w-32 h-20 dot-grid-live" />
          </div>

          {/* RIGHT: Avatar card with frame */}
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
              <div className="absolute hidden sm:block -left-10 top-1/2 -translate-y-1/2 font-mono-tech text-xs text-muted-foreground tracking-[0.3em] [writing-mode:vertical-rl] rotate-180">
                1.0
              </div>
              <div className="absolute hidden sm:block -right-10 bottom-0 font-mono-tech text-xs text-muted-foreground tracking-[0.3em] [writing-mode:vertical-rl]">
                2.0
              </div>

              {/* Avatar */}
              <div className="relative w-[min(20rem,calc(100vw-3rem))] aspect-[320/416] h-auto sm:w-80 sm:h-[26rem] md:w-96 md:h-[32rem] lg:w-[26rem] lg:h-[34rem] rounded-2xl overflow-hidden bg-card border border-border animate-float">
                <img
                  src={profileImg}
                  alt="Mohamed Nasser — cartoon avatar with headphones"
                  className="w-full h-full object-cover object-center"
                />
                {/* Subtle vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>

              {/* Floating tag */}
              <div className="absolute -top-3 -right-3 bg-primary text-primary-foreground font-mono-tech text-[10px] tracking-widest px-3 py-1.5 rounded-full z-10">
                CHAPTER 01
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Floating dock */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
        <div className="dock-shadow bg-card md:bg-card/90 md:backdrop-blur-xl rounded-full px-3 py-3 flex items-center gap-1">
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
