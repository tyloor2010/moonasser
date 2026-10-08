import { ArrowUpRight, Mail } from "lucide-react";
import { Card } from "@/components/ui/card";
import ScrollReveal from "./ScrollReveal";
import { EMAIL, SOCIALS } from "@/lib/socials";

const Contact = () => {
  return (
    <section id="contact" className="relative py-20">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center mb-12">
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
          <a href={`mailto:${EMAIL}`} className="group block max-w-xl mx-auto mb-8">
            <Card className="p-8 bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/60 transition-all duration-300 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
                <Mail className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-1">Get in Touch</h3>
              <p className="text-sm text-muted-foreground mb-5">
                My inbox is open — for collaborations, mentoring, or just a good tech chat.
              </p>
              <span className="inline-flex items-center gap-2 font-mono-tech text-sm text-primary break-all">
                {EMAIL}
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Card>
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
                className="group flex items-center gap-3 rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm px-4 py-3.5 hover:border-primary/60 hover:bg-card transition-all duration-300"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-foreground leading-tight">
                    {label}
                  </span>
                  <span className="block text-xs text-muted-foreground truncate">
                    {handle}
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
