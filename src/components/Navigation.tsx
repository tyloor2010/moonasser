import { useState, useEffect } from "react";
import { Menu, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import MuteToggle from "./MuteToggle";
import logoImg from "@/assets/mohamed-avatar.webp";

const navLinks = [
  { href: "#top", label: "Prologue" },
  { href: "#ma-studio", label: "Origin" },
  { href: "#skills", label: "Arsenal" },
  { href: "#work", label: "Lab" },
  { href: "#designs", label: "Designs" },
  { href: "#book", label: "Book" },
  { href: "#apparel", label: "Team Kits" },
  { href: "#videos", label: "Screenings" },
  { href: "#contact", label: "Connect" },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Live Cairo clock for the menu footer — only ticks while the menu is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Africa/Cairo",
    });
    const tick = () => setClock(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [isMobileMenuOpen]);

  // Lock body scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || isMobileMenuOpen
            ? "bg-card md:bg-card/80 md:backdrop-blur-lg border-b border-border/30"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <a href="#top" aria-label="Home" className="block">
                <img
                  src={logoImg}
                  alt="Mohamed Nasser"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-lg border border-border/50 object-cover"
                />
              </a>
              <span className="hidden sm:flex items-center font-mono-tech text-[10px] tracking-[0.3em] text-muted-foreground">
                ● PORTFOLIO / 2026
              </span>
            </div>

            <div className="hidden md:flex ml-auto min-w-0 items-center space-x-4 lg:space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-1.5 md:ml-4 md:gap-3">
              <MuteToggle />
              <Button
                variant="ghost"
                size="icon"
                className="-mr-2 md:hidden"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full-screen cinematic mobile menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex flex-col bg-background overflow-hidden">

          {/* Links */}
          <nav aria-label="Mobile navigation" className="mobile-menu-links mt-14 min-h-0 flex-1 flex flex-col justify-start px-8 pt-4 pb-4 space-y-1 overflow-y-auto overscroll-contain">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="group relative flex shrink-0 items-baseline gap-4 py-2.5 animate-menu-item"
                style={{ animationDelay: `${0.08 + i * 0.06}s` }}
              >
                <span className="font-handwritten text-xl text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[clamp(2rem,9vw,3rem)] font-extrabold uppercase leading-none tracking-tighter text-foreground transition-all duration-300 group-hover:pl-3 group-hover:text-primary">
                  {link.label}
                </span>
                <span className="absolute left-0 bottom-1.5 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Footer */}
          <footer className="shrink-0 px-8 pb-8 pt-5 flex flex-col gap-4 border-t border-border/30">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Learning & Building
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-mono-tech text-xs tracking-wider text-muted-foreground">
                <MapPin className="h-3 w-3 text-primary" />
                CAIRO, EGYPT
              </span>
              <span className="font-mono-tech text-xs tabular-nums text-muted-foreground/70">
                {clock || "--:--:--"}
              </span>
            </div>
          </footer>
        </div>
      )}
    </>
  );
};

export default Navigation;
