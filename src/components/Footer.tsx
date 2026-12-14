import { SOCIALS } from "@/lib/socials";

const Footer = () => {
  return (
    <footer className="relative pt-10 pb-28 border-t border-border/30 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-5">
          <p
            className="font-handwritten text-xl text-primary"
            style={{ transform: "rotate(-2deg)" }}
          >
            the story continues...
          </p>

          <div className="flex items-center gap-1">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <p className="text-muted-foreground/40 text-xs">
            © {new Date().getFullYear()} Mohamed Nasser — Built with curiosity.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
