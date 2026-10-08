import { Code, Globe, Brain, Bot, Shield, Gamepad2, Palette, Puzzle } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

type Level = 1 | 2 | 3 | 4 | 5;
const LEVELS: Record<Level, string> = { 1: "Exploring", 2: "Learning", 3: "Building", 4: "Shipping", 5: "Confident" };

const skills: { icon: JSX.Element; title: string; note: string; level: Level; stack: string[]; proof: string }[] = [
  { icon: <Globe />, title: "Web Development", note: "Built and launched real education platforms used by students.", level: 4, stack: ["React", "TypeScript", "Tailwind"], proof: "SiderEdu · Sider IGCSE" },
  { icon: <Code />, title: "Programming", note: "Learning by building — every project teaches a new pattern.", level: 4, stack: ["JavaScript", "Python"], proof: "All 4 live projects" },
  { icon: <Palette />, title: "Design & UX", note: "Logos, layouts and flows that feel smooth, not just work.", level: 4, stack: ["Figma", "Framer"], proof: "Framer marketplace" },
  { icon: <Puzzle />, title: "Problem Solving", note: "Turning a big idea into small, shippable steps.", level: 4, stack: ["Logic", "Debugging"], proof: "Real SAT Prep" },
  { icon: <Brain />, title: "AI", note: "Using AI inside products — like the assistant on this site.", level: 3, stack: ["Prompting", "AI APIs"], proof: "M.AI chatbot" },
  { icon: <Shield />, title: "Cybersecurity", note: "Studying how systems break — and how to protect them.", level: 2, stack: ["Linux", "Networking"], proof: "Self-study labs" },
  { icon: <Bot />, title: "Robotics", note: "Where code meets the physical world — sensors and motion.", level: 2, stack: ["Arduino", "Electronics"], proof: "School builds" },
  { icon: <Gamepad2 />, title: "Game Dev", note: "Prototyping game loops and interactive logic.", level: 2, stack: ["Game engines"], proof: "Prototypes" },
];

const Skills = () => (
  <section id="skills" className="relative py-24 md:py-32">
    <div className="container mx-auto px-4">
      <ScrollReveal>
        <div className="mb-12 md:mb-16">
          <span className="font-handwritten text-2xl md:text-4xl text-primary inline-block mb-2" style={{ transform: "rotate(-2deg)" }}>
            the arsenal
          </span>
          <h2 className="font-display text-6xl md:text-8xl lg:text-[9rem] text-foreground leading-[0.85]">
            <span className="block">SKILLS</span>
            <span className="block text-stroke">IN</span>
            <span className="block">PROGRESS</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg max-w-2xl">
            No fake percentages — each skill is rated by what I've actually built with it.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs font-mono uppercase tracking-widest text-muted-foreground">
            {(Object.keys(LEVELS) as unknown as Level[]).map((l) => (
              <span key={l} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" style={{ opacity: Number(l) / 5 }} />
                {l} {LEVELS[l]}
              </span>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {skills.map((s, i) => (
          <ScrollReveal key={s.title} delay={i * 60}>
            <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_20px_50px_-20px_hsl(var(--primary)/0.5)]">
              <span className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] leading-none text-foreground/5 transition-colors duration-500 group-hover:text-primary/10">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative flex items-center justify-between mb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground group-hover:rotate-6 [&_svg]:h-6 [&_svg]:w-6">
                  {s.icon}
                </div>
                <span className="font-handwritten text-xl text-primary" style={{ transform: "rotate(-3deg)" }}>
                  {LEVELS[s.level]}
                </span>
              </div>
              <h3 className="relative font-display text-3xl tracking-wide text-foreground mb-2">{s.title}</h3>
              <p className="relative text-sm text-muted-foreground mb-5">{s.note}</p>

              <div className="relative flex gap-1.5 mb-5" aria-label={`Level ${s.level} of 5`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className={`h-1.5 flex-1 rounded-full transition-all duration-700 ${n <= s.level ? "bg-primary" : "bg-muted"}`} style={{ transitionDelay: `${n * 80}ms` }} />
                ))}
              </div>

              <div className="relative flex flex-wrap gap-1.5 mb-4">
                {s.stack.map((t) => (
                  <span key={t} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-foreground/80">{t}</span>
                ))}
              </div>
              <p className="relative border-t border-dashed border-border pt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                used in → <span className="text-primary">{s.proof}</span>
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
