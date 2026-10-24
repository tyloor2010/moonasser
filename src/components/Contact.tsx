import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { EMAIL, SOCIALS } from "@/lib/socials";
import resumeAsset from "@/assets/resume.pdf.asset.json";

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

        {/* Résumé download */}
        <ScrollReveal direction="scale" delay={200}>
          <a
            href={resumeAsset.url}
            download="Mohamed_Nasser_Resume.pdf"
            className="group flex items-center justify-center gap-3 max-w-xl mx-auto mb-12 rounded-2xl border border-border/50 bg-card/60 px-6 py-5 transition-colors duration-300 hover:border-primary/60"
          >
            <FileDown className="w-5 h-5 text-primary shrink-0" />
            <span className="font-mono-tech text-sm md:text-base text-foreground">
              Download My Résumé
            </span>
            <ArrowUpRight className="w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
          </a>
        </ScrollReveal>

        {/* Social icons — simple row */}
        <ScrollReveal delay={250}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="group relative inline-flex items-center justify-center w-12 h-12 rounded-full border border-border/50 bg-card/60 text-muted-foreground transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20"
              >
                <Icon className="w-5 h-5" />
                <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border/50 bg-card px-2 py-1 font-mono-tech text-[10px] text-foreground opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:-bottom-9">
                  {label}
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
