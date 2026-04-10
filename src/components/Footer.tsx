import { Github, Youtube, Linkedin, Globe } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/svicko71", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/youssef-abdelhamed-salama", label: "LinkedIn" },
    { icon: Globe, href: "https://www.behance.net/youssefsalama14", label: "Behance" },
    { icon: Youtube, href: "https://www.youtube.com/@TruthlessTavern", label: "YouTube" },
  ];

  return (
    <footer className="relative py-10 border-t border-border/30 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="text-muted-foreground/50 hover:text-primary transition-colors"
              >
                <link.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <p className="text-muted-foreground/40 text-xs">
            © {new Date().getFullYear()} Youssef Salama — The story continues.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
