import { Mail, Youtube, MessageCircle, Phone, Linkedin, Github, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ScrollReveal from "./ScrollReveal";

const Contact = () => {
  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, label: "GitHub", href: "https://github.com/svicko71" },
    { icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn", href: "https://www.linkedin.com/in/youssef-abdelhamed-salama" },
    { icon: <Globe className="w-5 h-5" />, label: "Behance", href: "https://www.behance.net/youssefsalama14" },
    { icon: <Youtube className="w-5 h-5" />, label: "Truthless Tavern", href: "https://www.youtube.com/@TruthlessTavern" },
    { icon: <Youtube className="w-5 h-5" />, label: "2nd Channel", href: "https://www.youtube.com/channel/UCnvqkNrGCJL8Ekmv7paXDZg" },
  ];

  return (
    <section id="contact" className="relative py-20">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="text-muted-foreground text-lg leading-relaxed italic">
              Every great story needs its next chapter. Let's write it together.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="scale" delay={200}>
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 bg-card/80 backdrop-blur-sm border-border/50">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <ScrollReveal direction="left" delay={300}>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                      <Mail className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Email</h3>
                    <a href="mailto:truthlesstavernoffical@gmail.com" className="text-sm text-primary hover:text-primary/80 transition-colors break-all">
                      truthlesstavernoffical@gmail.com
                    </a>
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="right" delay={400}>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-secondary/10 rounded-full mb-4">
                      <MessageCircle className="w-7 h-7 text-secondary" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">WhatsApp</h3>
                    <a href="https://wa.me/201500640603" target="_blank" rel="noopener noreferrer" className="text-sm text-secondary hover:text-secondary/80 transition-colors flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4" />
                      +20 1500640603
                    </a>
                  </div>
                </ScrollReveal>
              </div>

              <div className="border-t border-border/50 pt-8">
                <h4 className="text-sm tracking-widest uppercase text-muted-foreground/60 text-center mb-6 font-mono">Connect</h4>
                <div className="flex flex-wrap justify-center gap-3">
                  {socialLinks.map((link, index) => (
                    <ScrollReveal key={index} delay={500 + index * 80} direction="up">
                      <Button variant="outline" size="sm" className="border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all gap-2" asChild>
                        <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                          {link.icon}
                          <span className="text-xs">{link.label}</span>
                        </a>
                      </Button>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
