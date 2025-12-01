import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import profileImg from "@/assets/profile-new.png";

const Hero = () => {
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
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/90" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="mb-8 inline-block">
          <div className="relative w-48 h-48 mx-auto mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-xl opacity-50 animate-pulse" />
            <img
              src={profileImg}
              alt="Youssef Salama"
              className="relative w-full h-full rounded-full object-cover border-4 border-primary"
            />
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-6">
          <span className="glow-text">Youssef</span>{" "}
          <span className="glow-text-magenta">Salama</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-4">
          AI Engineer | Storyteller | Content Creator
        </p>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          Creating worlds through technology, art, and imagination. Specialized in voice over,
          marketing, 3D modeling, animation, and AI engineering.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <a href="#projects">View Projects</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10"
          >
            <a href="#contact">Get in Touch</a>
          </Button>
        </div>

        <a href="#about" className="inline-block animate-bounce">
          <ArrowDown className="w-8 h-8 text-primary" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
