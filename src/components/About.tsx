import { Link } from "react-router-dom";
import { Brain, Cpu, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";

const About = () => {
  return (
    <section id="chapter-1" className="relative py-24 md:py-32 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Massive section heading */}
        <ScrollReveal>
          <div className="mb-12 md:mb-16">
            <span
              className="font-handwritten text-2xl md:text-4xl text-primary inline-block mb-2"
              style={{ transform: "rotate(-2deg)" }}
            >
              the story of
            </span>
            <h2 className="font-display text-6xl md:text-8xl lg:text-[9rem] text-foreground leading-[0.85]">
              <span className="block">A KID WHO</span>
              <span className="block text-stroke">DISSECTED</span>
              <span className="block">GAMES.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
            <ScrollReveal delay={100}>
              <p>
                Growing up, I didn't just play games — I{" "}
                <span className="text-primary font-medium">dissected them</span>.
                Every enemy AI pattern, every procedural level, every narrative twist became a lesson.
                I wanted to understand the magic behind the screen. And then, I wanted to create it.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p>
                Today I'm an{" "}
                <span className="text-foreground font-semibold">AI Products Expert &amp; Game Developer</span>{" "}
                bridging <span className="text-primary">technology</span> and{" "}
                <span className="text-foreground">storytelling</span> — building intelligent systems that
                make experiences feel alive.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={300}>
              <div className="border-l-2 border-primary/40 pl-6 py-2 my-8">
                <p
                  className="font-handwritten text-2xl md:text-3xl text-foreground"
                  style={{ transform: "rotate(-1deg)" }}
                >
                  "games aren't products — they're worlds you architect."
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Side stats */}
          <ScrollReveal direction="right" delay={200} className="md:col-span-5">
            <div className="space-y-4">
              {[
                { k: "08+", v: "Years building intelligent systems" },
                { k: "12+", v: "Disciplines mastered" },
                { k: "#02", v: "Abu Dhabi FC 25 — pro player" },
              ].map((s) => (
                <div
                  key={s.k}
                  className="bg-card border border-border rounded-2xl p-5 flex items-baseline gap-5"
                >
                  <span className="font-display text-5xl md:text-6xl text-primary leading-none">
                    {s.k}
                  </span>
                  <span className="text-sm text-muted-foreground">{s.v}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* X Zen Feature */}
        <ScrollReveal direction="scale" delay={200}>
          <div className="mt-20">
            <div className="bg-card border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />
              <div className="relative">
                <span className="font-mono-tech text-[10px] tracking-[0.4em] uppercase text-primary/70">
                  ● Flagship Project
                </span>
                <h3 className="font-display text-5xl md:text-7xl mt-3 mb-4 text-foreground">
                  X ZEN
                </h3>
                <p className="text-muted-foreground mb-8 leading-relaxed max-w-2xl text-lg">
                  A narrative-driven action game exploring artificial intelligence, warfare,
                  and what it means to be human in an automated world.
                </p>

                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  {[
                    { icon: Cpu, t: "Multi-dimensional Worlds", d: "Interconnected environments" },
                    { icon: Brain, t: "Advanced Enemy AI", d: "Adaptive opponents" },
                    { icon: MessageCircle, t: "Dynamic Narrator", d: "Reacts to player choices" },
                  ].map(({ icon: Icon, t, d }, i) => (
                    <ScrollReveal key={t} delay={i * 100}>
                      <div className="flex items-start gap-3 p-4 bg-background/50 rounded-xl border border-border/50">
                        <Icon className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h5 className="font-semibold mb-1 text-sm">{t}</h5>
                          <p className="text-xs text-muted-foreground">{d}</p>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>

                <Link to="/x-zen">
                  <Button variant="outline" className="border-primary/30 hover:bg-primary/10 group rounded-full">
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
