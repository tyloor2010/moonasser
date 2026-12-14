import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";

const BookEntrance = () => {
  const [opening, setOpening] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const navigate = useNavigate();

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (window.location.hash !== "#book") return;
    const frame = requestAnimationFrame(() =>
      document.getElementById("book")?.scrollIntoView({ behavior: "instant" }),
    );
    return () => cancelAnimationFrame(frame);
  }, []);

  const open = () => {
    setOpening(true);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    timer.current = setTimeout(
      () => navigate("/book"),
      reducedMotion ? 0 : 420,
    );
  };

  return (
    <section
      id="book"
      className="relative scroll-mt-20 border-b border-border lg:border-l lg:border-t py-16 md:py-24"
    >
      <div className="container mx-auto px-5">
        <ScrollReveal>
          <div className="flex flex-col items-center gap-6 text-center">
            <span className="font-handwritten text-2xl text-primary md:text-3xl">
              everything I learned, in one place
            </span>
            <h2 className="font-display text-5xl leading-none tracking-normal text-foreground sm:text-7xl lg:text-6xl xl:text-7xl">
              MY BOOK
            </h2>
            <Button
              variant="ghost"
              aria-label="Open The Dev Field Book"
              disabled={opening}
              onClick={open}
              className={`dev-book group relative mt-4 h-auto w-full max-w-lg whitespace-normal rounded-none p-0 hover:bg-transparent hover:text-foreground disabled:opacity-100 ${opening ? "is-opening" : ""}`}
            >
              <span className="dev-book-pages" aria-hidden="true" />
              <span className="dev-book-cover flex flex-col justify-between p-6 text-left sm:p-8">
                <span className="flex items-center justify-between">
                  <BookOpen className="text-primary [&]:size-6" />
                  <span className="font-mono-tech text-xs text-muted-foreground">
                    MN / FIELD NOTES
                  </span>
                </span>
                <span className="flex items-end justify-between gap-4">
                  <span className="font-display text-3xl leading-none tracking-normal sm:text-4xl">
                    THE DEV
                    <br />
                    FIELD BOOK.
                  </span>
                  <ArrowUpRight className="text-primary [&]:size-8" />
                </span>
              </span>
            </Button>
            <span className="font-handwritten text-xl text-muted-foreground">
              everything I learned, in one book
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default BookEntrance;
