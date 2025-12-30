import { Mail, Youtube, Facebook, MessageCircle, Phone, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Contact = () => {
  const socialLinks = [
    {
      icon: <Github className="w-6 h-6" />,
      label: "GitHub",
      href: "https://github.com/svicko71",
      color: "hover:text-foreground",
    },
    {
      icon: <Youtube className="w-6 h-6" />,
      label: "YouTube",
      href: "https://www.youtube.com/@TruthlessTavern",
      color: "hover:text-red-500",
    },
    {
      icon: <Facebook className="w-6 h-6" />,
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61583477663702",
      color: "hover:text-blue-500",
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/youssef-salama-876959392",
      color: "hover:text-blue-600",
    },
  ];

  return (
    <section id="contact" className="relative py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text-magenta">
            Let's Connect
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ready to bring your project to life? Get in touch!
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="p-8 bg-card border-border">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Email Me</h3>
                <a
                  href="mailto:truthlesstavernoffical@gmail.com"
                  className="text-sm text-primary hover:text-primary/80 transition-colors break-all"
                >
                  truthlesstavernoffical@gmail.com
                </a>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-4">
                  <MessageCircle className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
                <a
                  href="https://wa.me/201500640603"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-secondary hover:text-secondary/80 transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  +20 1500640603
                </a>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <h4 className="text-xl font-semibold text-center mb-6">Follow Me</h4>
              <div className="flex justify-center gap-4">
                {socialLinks.map((link, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="lg"
                    className={`border-border ${link.color} transition-colors`}
                    asChild
                  >
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                    >
                      {link.icon}
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </Card>

          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              Available for freelance projects and collaborations
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
