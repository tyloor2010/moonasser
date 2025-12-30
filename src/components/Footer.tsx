import { Github, Youtube, Linkedin, Facebook } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/svicko71", label: "GitHub" },
    { icon: Youtube, href: "https://www.youtube.com/@TruthlessTavern", label: "YouTube" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/youssef-salama-876959392", label: "LinkedIn" },
    { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61583477663702", label: "Facebook" },
  ];

  return (
    <footer className="relative py-8 border-t border-border bg-card/50">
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
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Youssef Salama. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Crafted with passion and futuristic vibes
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;