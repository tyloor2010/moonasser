import { useState } from "react";
import { PROJECTS, type Project } from "@/lib/projects";
import Reveal from "./Reveal";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const SiteWork = () => {
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <section
      id="work"
      className="scroll-mt-14 bg-reel-paper px-4 py-24 font-reel"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 flex flex-wrap items-end gap-3">
          <h2 className="text-5xl font-black tracking-tight text-reel-ink md:text-8xl">
            things I built
          </h2>
          <span className="mb-2 -rotate-3 rounded-md border-2 border-reel-ink bg-reel-yellow px-2 py-0.5 text-sm font-black shadow-[3px_3px_0_hsl(var(--reel-ink))]">
            {PROJECTS.length} projects
          </span>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal
              key={p.title}
              anim="intro-drop"
              delay={(i % 3) * 120}
              style={{ "--r": "0deg" } as React.CSSProperties}
            >
              <button
                onClick={() => setOpen(p)}
                className="group block w-full overflow-hidden rounded-xl border-2 border-reel-ink bg-reel-paper text-left shadow-[5px_5px_0_hsl(var(--reel-ink))] transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0_hsl(var(--reel-red))]"
              >
                <div
                  className={`aspect-square overflow-hidden border-b-2 border-reel-ink ${p.imageBg}`}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${p.imageFit === "contain" ? "object-contain p-6" : "object-cover"}`}
                  />
                </div>
                <div className="p-4">
                  <span className="text-xs font-black text-reel-red">
                    {String(i + 1).padStart(2, "0")} · {p.category}
                  </span>
                  <h3 className="mt-1 text-2xl font-black text-reel-ink">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-reel-ink/70">
                    {p.description}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog
        open={open !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setOpen(null);
        }}
      >
        <DialogContent className="max-h-[90svh] overflow-auto border-2 border-reel-ink bg-reel-paper shadow-[8px_8px_0_hsl(var(--reel-red))]">
          {open && (
            <>
              <span className="text-xs font-black text-reel-red">
                {open.category}
              </span>
              <DialogTitle className="text-3xl font-black text-reel-ink">
                {open.title}
              </DialogTitle>
              <DialogDescription className="text-reel-ink/80">
                {open.detailedDescription}
              </DialogDescription>
              <div className="flex flex-wrap gap-2">
                {open.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border-2 border-reel-ink bg-reel-yellow px-2 py-0.5 text-xs font-black"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                {open.link && (
                  <a
                    href={open.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border-2 border-reel-ink bg-reel-red px-4 py-2 text-sm font-black text-reel-paper shadow-[3px_3px_0_hsl(var(--reel-ink))]"
                  >
                    View project ↗
                  </a>
                )}
                <DialogClose asChild>
                  <button
                    type="button"
                    className="rounded-md border-2 border-reel-ink px-4 py-2 text-sm font-black"
                  >
                    close
                  </button>
                </DialogClose>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default SiteWork;
