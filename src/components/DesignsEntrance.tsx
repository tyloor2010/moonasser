import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";

const DesignsEntrance = () => {
  const [opening, setOpening] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const navigate = useNavigate();

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (window.location.hash !== "#designs") return;
    const frame = requestAnimationFrame(() =>
      document
        .getElementById("designs")
        ?.scrollIntoView({ behavior: "instant" }),
    );
    return () => cancelAnimationFrame(frame);
  }, []);

  const open = () => {
    setOpening(true);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    timer.current = setTimeout(
      () => navigate("/designs"),
      reducedMotion ? 0 : 420,
    );
  };

  return (
    <section
      id="designs"
      className="relative scroll-mt-20 border-y border-border py-16 md:py-24"
    >
      <div className="container mx-auto px-5">
        <ScrollReveal>
          <div className="flex flex-col items-center gap-6 text-center">
            <span className="font-handwritten text-2xl text-primary md:text-3xl">
              a different side of me
            </span>
            <h2 className="font-display text-5xl leading-none tracking-normal text-foreground sm:text-7xl lg:text-6xl xl:text-7xl">
              MY DESIGNS
            </h2>
            <Button
              variant="ghost"
              aria-label="Open My Designs"
              disabled={opening}
              onClick={open}
              className={`design-folder group relative mt-4 h-auto w-full max-w-lg whitespace-normal rounded-none p-0 hover:bg-transparent hover:text-foreground disabled:opacity-100 ${opening ? "is-opening" : ""}`}
            >
              <span className="design-folder-back" aria-hidden="true" />
              <span
                className="design-folder-sheet design-folder-sheet-one"
                aria-hidden="true"
              >
                <span className="design-sheet-line" />
                <span className="design-sheet-circle" />
              </span>
              <span
                className="design-folder-sheet design-folder-sheet-two"
                aria-hidden="true"
              >
                <span className="design-sheet-grid" />
              </span>
              <span className="design-folder-front flex flex-col justify-between p-6 text-left sm:p-8">
                <span className="flex items-center justify-between">
                  <FolderOpen className="text-primary [&]:size-6" />
                  <span className="font-mono-tech text-xs text-muted-foreground">
                    MN / CREATIVE ARCHIVE
                  </span>
                </span>
                <span className="flex items-end justify-between gap-4">
                  <span className="font-display text-3xl leading-none tracking-normal sm:text-4xl">
                    MY
                    <br />
                    DESIGNS.
                  </span>
                  <ArrowUpRight className="text-primary [&]:size-8" />
                </span>
              </span>
            </Button>
            <span
              className="font-handwritten text-xl text-muted-foreground"
              dir="rtl"
            >
              حتة من خيالي
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default DesignsEntrance;
