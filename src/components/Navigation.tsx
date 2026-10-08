import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import MuteToggle from "./MuteToggle";


const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Prologue" },
    { href: "#chapter-1", label: "Origin" },
    { href: "#skills", label: "Arsenal" },
    { href: "#projects", label: "Lab" },
    { href: "#videos", label: "Screenings" },
    { href: "#contact", label: "Connect" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen ? "bg-card/80 backdrop-blur-lg border-b border-border/30" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <a href="#home" className="text-lg font-bold glow-text font-mono tracking-wider">
              MN
            </a>
            <span className="hidden sm:flex items-center font-mono-tech text-[10px] tracking-[0.3em] text-muted-foreground">
              ● PORTFOLIO / 2026
            </span>
          </div>

          <div className="hidden md:flex ml-auto items-center space-x-6">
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

          <div className="ml-auto flex items-center gap-1.5 md:ml-5 md:gap-3">
            <MuteToggle />
            <Button
              variant="ghost"
              size="icon"
              className="-mr-2 md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>

        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/30 bg-card/95 backdrop-blur-xl shadow-xl">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
