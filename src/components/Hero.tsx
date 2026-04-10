import { ArrowDown, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import profileImg from "@/assets/profile-new.png";
import { useEffect, useState } from "react";

const Hero = () => {
  const [showContent, setShowContent] = useState(false);
  const [showSubtext, setShowSubtext] = useState(false);
  const [showCTA, setShowCTA] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowContent(true), 500);
    const t2 = setTimeout(() => setShowSubtext(true), 1500);
    const t3 = setTimeout(() => setShowCTA(true), 2500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark cinematic overlay */}
      <div className="absolute inset-0 bg-background/92" />
      
      {/* Animated grid lines */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
        <div className="absolute right-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-[15%] w-1 h-1 bg-primary rounded-full animate-pulse" />
        <div className="absolute top-40 right-[20%] w-1.5 h-1.5 bg-secondary rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-32 left-[30%] w-1 h-1 bg-accent rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-60 right-[35%] w-0.5 h-0.5 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Opening narration */}
        <p className={`text-sm tracking-[0.3em] uppercase text-primary/60 font-mono mb-8 transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          Every story begins with a spark...
        </p>
        
        {/* Profile image */}
        <div className={`mb-8 inline-block transition-all duration-1000 delay-300 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
          <div className="relative w-40 h-40 mx-auto mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-xl opacity-40 animate-pulse" />
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-full opacity-60 animate-spin" style={{ animationDuration: '8s' }} />
            <img
              src={profileImg}
              alt="Youssef Salama"
              className="relative w-full h-full rounded-full object-cover border-2 border-primary/50"
            />
          </div>
        </div>

        <h1 className={`text-5xl md:text-8xl font-bold mb-4 transition-all duration-1000 delay-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="glow-text">Youssef</span>{" "}
          <span className="glow-text-magenta">Salama</span>
        </h1>

        <div className={`transition-all duration-1000 ${showSubtext ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="text-lg md:text-xl text-muted-foreground mb-2">
            Game Developer · AI Architect · Digital Storyteller
          </p>
          <p className="text-sm text-muted-foreground/70 max-w-xl mx-auto mb-8 italic">
            "I don't just build games — I architect worlds where technology and creativity converge."
          </p>
        </div>

        <div className={`flex flex-wrap gap-4 justify-center mb-16 transition-all duration-1000 ${showCTA ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30">
            <a href="#chapter-1">Begin The Story</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary/50 text-primary hover:bg-primary/10"
          >
            <a href="#contact">Get in Touch</a>
          </Button>
        </div>

        <a href="#chapter-1" className={`inline-flex flex-col items-center gap-1 transition-all duration-1000 ${showCTA ? 'opacity-100' : 'opacity-0'}`}>
          <span className="text-xs tracking-widest uppercase text-muted-foreground/50 font-mono">Scroll to begin</span>
          <ChevronDown className="w-5 h-5 text-primary/60 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
