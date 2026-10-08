import { ArrowUpRight, Mail } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { EMAIL, SOCIALS } from "@/lib/socials";

const Contact = () => {
  return (
    <section id="contact" className="relative py-20 overflow-hidden">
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

        {/* Email */}
        <ScrollReveal direction="scale" delay={150}>
          <a
            href={`mailto:${EMAIL}`}
            className="group flex items-center justify-center gap-3 max-w-xl mx-auto mb-12 rounded-2xl border border-border/50 bg-card/60 px-6 py-5 transition-colors duration-300 hover:border-primary/60"
          >
            <Mail className="w-5 h-5 text-primary shrink-0" />
            <span className="font-mono-tech text-sm md:text-base text-foreground break-all">
              {EMAIL}
            </span>
            <ArrowUpRight className="w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
          </a>
        </ScrollReveal>

        {/* Social grid */}
        <ScrollReveal delay={250}>
          <div className="max-w-3xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SOCIALS.map(({ label, handle, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-border/50 bg-card/60 px-4 py-4 transition-colors duration-300 hover:border-primary/60"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary shrink-0 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground leading-tight">
                    {label}
                  </span>
                  <span className="block font-mono-tech text-xs text-muted-foreground truncate">
                    {handle}
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 ml-auto text-muted-foreground/50 shrink-0 transition-all duration-300 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
