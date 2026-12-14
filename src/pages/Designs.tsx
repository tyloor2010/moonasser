import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { designs } from "@/lib/designs";

const PAGE_SIZE = 48;

const Designs = () => {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const [shownCount, setShownCount] = useState(PAGE_SIZE);
  const categories = [
    "All",
    ...new Set(designs.map((design) => design.category)),
  ];
  const visible =
    category === "All"
      ? designs
      : designs.filter((design) => design.category === category);
  const shown = visible.slice(0, shownCount);
  const current = selected === null ? undefined : visible[selected];

  useEffect(() => {
    const title = document.title;
    document.title = "My Designs — Mohamed Nasser";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      document.title = title;
    };
  }, []);

  const move = (step: number) => {
    if (selected === null || visible.length === 0) return;
    setSelected((selected + step + visible.length) % visible.length);
  };

  useEffect(() => {
    if (selected === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight")
        setSelected((value) =>
          value === null ? null : (value + 1) % visible.length,
        );
      if (event.key === "ArrowLeft")
        setSelected((value) =>
          value === null ? null : (value - 1 + visible.length) % visible.length,
        );
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selected, visible.length]);

  return (
    <div className="relative min-h-svh bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto flex min-h-16 items-center justify-between gap-4 px-5">
          <Button variant="ghost" asChild>
            <Link to="/#designs">
              <ArrowLeft />
              Back to portfolio
            </Link>
          </Button>
          <div className="flex items-center gap-4">
            <span className="font-mono-tech text-xs text-muted-foreground">
              MN
            </span>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-5 pb-16 pt-12 md:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
          <div>
            <span className="mb-4 block font-handwritten text-2xl text-primary md:text-3xl">
              inside my head
            </span>
            <h1 className="font-display text-5xl leading-[0.95] tracking-normal sm:text-7xl md:text-8xl">
              MY
              <br />
              <span className="text-primary">DESIGNS.</span>
            </h1>
          </div>
          <div className="text-right">
            <p className="font-handwritten text-xl text-muted-foreground">
              ideas turned into visuals
            </p>
            <p className="mt-3 font-mono-tech text-xs text-muted-foreground">
              {String(designs.length).padStart(2, "0")} / WORKS
            </p>
          </div>
        </div>
        {designs.length === 0 ? (
          <div className="flex min-h-[340px] flex-col items-center justify-center gap-5 py-16 text-center">
            <FolderOpen className="h-16 w-16 stroke-1 text-primary" />
            <p
              className="font-handwritten text-2xl text-muted-foreground"
              dir="rtl"
            >
              لسه في حاجات حلوة جاية.
            </p>
          </div>
        ) : (
          <>
            {categories.length > 2 && (
              <div
                className="flex flex-wrap gap-2 py-6"
                aria-label="Design categories"
              >
                {categories.map((item) => (
                  <Button
                    key={item}
                    variant={item === category ? "default" : "ghost"}
                    aria-pressed={item === category}
                    onClick={() => {
                      setCategory(item);
                      setSelected(null);
                      setShownCount(PAGE_SIZE);
                    }}
                  >
                    {item}
                  </Button>
                ))}
              </div>
            )}
            <div className="designs-grid mt-8">
              {shown.map((design, index) => (
                <article key={design.id} className="designs-work">
                  <Button
                    variant="ghost"
                    className="group block h-auto w-full overflow-hidden rounded-none p-0 hover:bg-transparent"
                    aria-label={`View ${design.title}`}
                    onClick={() => setSelected(index)}
                  >
                    <div className="aspect-[4/5] w-full bg-muted/30">
                      <img
                        src={design.image}
                        alt={design.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
                      />
                    </div>
                  </Button>
                  <div className="flex items-start justify-between gap-3 py-4">
                    <div>
                      <h2 className="text-lg font-semibold">{design.title}</h2>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {design.category}
                      </p>
                      {design.note && (
                        <p className="mt-2 text-sm font-handwritten text-primary">
                          {design.note}
                        </p>
                      )}
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-primary" />
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-center gap-3">
              <p
                className="font-mono-tech text-xs text-muted-foreground"
                aria-live="polite"
              >
                Showing {Math.min(shownCount, visible.length)} of{" "}
                {visible.length} designs
              </p>
              {shownCount < visible.length && (
                <Button
                  variant="outline"
                  onClick={() => setShownCount((count) => count + PAGE_SIZE)}
                >
                  Load more designs
                </Button>
              )}
            </div>
          </>
        )}
        <footer className="flex flex-wrap justify-between gap-3 border-t border-border pt-6 font-mono-tech text-xs text-muted-foreground">
          <span>MOHAMED NASSER</span>
          <span>MY DESIGNS / {new Date().getFullYear()}</span>
        </footer>
      </main>
      <Dialog
        open={current !== undefined}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          aria-describedby={undefined}
          className="max-w-6xl border-border bg-background p-4 pt-12 sm:p-8"
        >
          {current && (
            <>
              <DialogTitle className="text-lg">{current.title}</DialogTitle>
              <div className="flex aspect-[4/5] max-h-[65svh] justify-center bg-muted/20">
                <img
                  src={current.image}
                  alt={current.title}
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
              {current.note && (
                <p className="text-sm font-handwritten text-primary">
                  {current.note}
                </p>
              )}
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">
                  {current.category}
                </span>
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Previous design"
                    onClick={() => move(-1)}
                    disabled={visible.length < 2}
                  >
                    <ChevronLeft />
                  </Button>
                  <span className="font-mono-tech text-xs">
                    {(selected ?? 0) + 1} / {visible.length}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Next design"
                    onClick={() => move(1)}
                    disabled={visible.length < 2}
                  >
                    <ChevronRight />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Designs;
