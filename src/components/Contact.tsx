import { Mail, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import ScrollReveal from "./ScrollReveal";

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
              I'm always up for talking about technology, AI, or new ideas.
              Whether you want to collaborate, mentor, or just chat — my inbox is open.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="scale" delay={200}>
          <div className="max-w-xl mx-auto">
            <Card className="p-8 bg-card/80 backdrop-blur-sm border-border/50 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                <Mail className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2">Get in Touch</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Reach out and let's start a conversation about tech, learning, or building something cool.
              </p>
              <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
                <MessageCircle className="w-4 h-4 text-primary" />
                <span>Social links coming soon — this story is just getting started.</span>
              </div>
            </Card>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
