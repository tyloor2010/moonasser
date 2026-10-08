import { ArrowUpRight, Mail } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { EMAIL, SOCIALS } from "@/lib/socials";

const Contact = () => {
  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary/10 blur-[140px]"
      />

      <div className="container relative mx-auto px-4">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span
              className="font-handwritten text-2xl md:text-4xl text-primary inline-block mb-2"
              style={{ transform: "rotate(-2deg)" }}
            >
              the next chapter
            </span>
            <h2 className="font-display text-5xl md:text-7xl text-foreground leading-[0.9] mb-6">
              LET'S CONNECT
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm always open to connecting with people who share an interest in
              technology, innovation, and learning.
            </p>
          </div>
        </ScrollReveal>

        {/* Email — the main door */}
        <ScrollReveal direction="scale" delay={150}>
          <a href={`mailto:${EMAIL}`} className="group relative block max-w-xl mx-auto mb-10">
            {/* halo */}
            <div
              aria-hidden
              className="absolute -inset-px rounded-3xl bg-gradient-to-r from-primary/60 via-primary/20 to-primary/60 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
            />
            <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/80 backdrop-blur-md p-10 text-center transition-all duration-500 group-hover:border-primary/50 group-hover:-translate-y-1 group-hover:shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.35)]">
              {/* shine sweep */}
              <div
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 ring-1 ring-primary/30 mb-5 transition-all duration-500 group-hover:bg-primary/20 group-hover:ring-primary/60 group-hover:scale-110">
                <Mail className="w-7 h-7 text-primary" />
              </div>
              <h3 className="relative font-display text-2xl tracking-wide text-foreground mb-2">
                GET IN TOUCH
              </h3>
              <p className="relative text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
                My inbox is open — for collaborations, mentoring, or just a good tech chat.
              </p>
              <span className="relative inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2.5 font-mono-tech text-sm text-primary break-all transition-colors duration-300 group-hover:bg-primary/10 group-hover:border-primary/60">
                {EMAIL}
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </div>
          </a>
        </ScrollReveal>

        {/* Social grid */}
        <ScrollReveal delay={250}>
          <div className="max-w-3xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SOCIALS.map(({ label, handle, href, icon: Icon }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/60 backdrop-blur-sm p-5 transition-all duration-500 hover:border-primary/50 hover:bg-card hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_hsl(var(--primary)/0.3)]"
              >
                {/* corner glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-primary/15 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                {/* index */}
                <span className="absolute top-4 right-4 font-mono-tech text-[10px] tracking-widest text-muted-foreground/50 transition-colors duration-300 group-hover:text-primary/70">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="relative inline-flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 mb-4 transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary group-hover:scale-105 group-hover:rotate-3">
                  <Icon className="w-5 h-5" />
                </span>

                <span className="relative block text-base font-semibold text-foreground leading-tight mb-0.5">
                  {label}
                </span>
                <span className="relative block font-mono-tech text-xs text-muted-foreground truncate transition-colors duration-300 group-hover:text-foreground/70">
                  {handle}
                </span>

                <span className="relative mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide uppercase text-muted-foreground/70 transition-colors duration-300 group-hover:text-primary">
                  Open
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
