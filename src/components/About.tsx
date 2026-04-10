import { Link } from "react-router-dom";
import { Brain, Cpu, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";

const About = () => {
  return (
    <section id="chapter-1" className="py-20 px-4 bg-background/50">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
          <ScrollReveal>
            <p className="text-xl md:text-2xl text-foreground font-light">
              It started with a controller in one hand and a dream in the other.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={100}>
            <p>
              Growing up, I didn't just play games — I <span className="text-primary font-medium">dissected them</span>. 
              Every enemy AI pattern, every procedural level, every narrative twist became a lesson. 
              I wanted to understand the magic behind the screen. And then, I wanted to create it.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p>
              Today, I'm <span className="text-foreground font-semibold">Youssef Salama</span> — a game developer and AI architect 
              who bridges the gap between <span className="text-primary">technology</span> and <span className="text-secondary">storytelling</span>. 
              I specialize in building intelligent systems — from adaptive enemy AI to procedural generation engines — 
              that make games feel alive and unpredictable.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={300}>
            <div className="border-l-2 border-primary/30 pl-6 py-2 my-8">
              <p className="italic text-muted-foreground/80">
                "Games are not just entertainment — they're interactive experiences that challenge, inspire, and connect us."
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <p>
              My toolkit spans <span className="text-primary">Unity & Unreal Engine</span>, <span className="text-secondary">C# & C++</span>, 
              and deep expertise in gameplay AI, behavior trees, and performance optimization. 
              But what truly sets me apart is how I think about games: not as products, but as <span className="text-foreground font-medium">experiences to be architected</span>.
            </p>
          </ScrollReveal>
        </div>

        {/* X Zen Feature */}
        <ScrollReveal direction="scale" delay={200}>
          <div className="mt-16">
            <div className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-secondary/5 to-transparent rounded-tr-full" />
              
              <div className="relative">
                <span className="text-xs tracking-[0.3em] uppercase text-primary/60 font-mono">Flagship Project</span>
                <h3 className="text-3xl font-bold mt-2 mb-4">
                  <span className="glow-text">X</span> <span className="glow-text-magenta">Zen</span>
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  A narrative-driven action game exploring themes of artificial intelligence, warfare, 
                  and what it means to be human in an increasingly automated world.
                </p>
                
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <ScrollReveal delay={100} direction="up">
                    <div className="flex items-start gap-3 p-4 bg-background/50 rounded-xl">
                      <Cpu className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h5 className="font-semibold mb-1 text-sm">Multi-dimensional Worlds</h5>
                        <p className="text-xs text-muted-foreground">Complex interconnected environments</p>
                      </div>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={200} direction="up">
                    <div className="flex items-start gap-3 p-4 bg-background/50 rounded-xl">
                      <Brain className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                      <div>
                        <h5 className="font-semibold mb-1 text-sm">Advanced Enemy AI</h5>
                        <p className="text-xs text-muted-foreground">Intelligent, adaptive opponents</p>
                      </div>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={300} direction="up">
                    <div className="flex items-start gap-3 p-4 bg-background/50 rounded-xl">
                      <MessageCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h5 className="font-semibold mb-1 text-sm">Dynamic Narrator</h5>
                        <p className="text-xs text-muted-foreground">Adapts to player choices</p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
                
                <Link to="/x-zen">
                  <Button variant="outline" className="border-primary/30 hover:bg-primary/10 group">
                    Learn More About X Zen
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;
