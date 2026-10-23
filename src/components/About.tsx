import { Brain, Rocket, Lightbulb, ArrowRight } from "lucide-react";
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
              <span className="block text-stroke">ASKED</span>
              <span className="block">"HOW?"</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
            <ScrollReveal delay={100}>
              <p>
                I'm Mohamed Nasser — a high school student who never settled for{" "}
                <span className="text-primary font-medium">"that's just how it works"</span>.
                I take things apart, experiment, break them, and rebuild them better.
                Curiosity isn't a hobby for me — it's how I learn.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p>
                Instead of waiting for textbooks, I{" "}
                <span className="text-foreground font-semibold">build, test, fail, and learn</span> —
                exploring <span className="text-primary">programming</span>,{" "}
                <span className="text-foreground">AI</span>,{" "}
                <span className="text-primary">cybersecurity</span>,{" "}
                <span className="text-foreground">robotics</span>, and{" "}
                <span className="text-primary">game development</span> on my own terms.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={250}>
              <p>
                I don't just learn for fun — I{" "}
                <span className="text-foreground font-semibold">sell digital products</span> too:{" "}
                <span className="text-primary">websites</span>,{" "}
                <span className="text-foreground">videos</span>,{" "}
                <span className="text-primary">motion graphics</span>, and{" "}
                <span className="text-foreground">creative designs</span> — everything crafted
                hands-on and ready for real people to use.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={300}>
              <div className="border-l-2 border-primary/40 pl-6 py-2 my-8">
                <p
                  className="font-handwritten text-2xl md:text-3xl text-foreground"
                  style={{ transform: "rotate(-1deg)" }}
                >
                  "good enough is never enough — if it can be improved, it should be."
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Side stats */}
          <ScrollReveal direction="right" delay={200} className="md:col-span-5">
            <div className="space-y-4">
              {[
                { k: "07+", v: "Tech fields explored independently" },
                { k: "100%", v: "Self-driven, hands-on learning" },
                { k: "∞", v: "Curiosity — always asking what's next" },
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

        {/* Mindset Feature */}
        <ScrollReveal direction="scale" delay={200}>
          <div className="mt-20">
            <div className="bg-card border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />
              <div className="relative">
                <span className="font-mono-tech text-[10px] tracking-[0.4em] uppercase text-primary/70">
                  ● The Mindset
                </span>
                <h3 className="font-display text-5xl md:text-7xl mt-3 mb-4 text-foreground">
                  BUILD. BREAK. LEARN.
                </h3>
                <p className="text-muted-foreground mb-8 leading-relaxed max-w-2xl text-lg">
                  I believe technology should solve real problems, look modern, and feel
                  intuitive. That mix of technical thinking and creativity is how I approach
                  every challenge.
                </p>

                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  {[
                    { icon: Brain, t: "Continuous Improvement", d: "Revisiting work until it's clean and professional" },
                    { icon: Lightbulb, t: "Creative & Entrepreneurial", d: "Ideas that go off the beaten path" },
                    { icon: Rocket, t: "Future-Focused", d: "AI, cybersecurity & advanced tech" },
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

                <a href="#skills">
                  <Button variant="outline" className="border-primary/30 hover:bg-primary/10 group rounded-full">
                    See What I'm Learning
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;
