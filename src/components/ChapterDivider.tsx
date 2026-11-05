import ScrollReveal from "./ScrollReveal";

interface ChapterDividerProps {
  chapter: number;
  title: string;
  subtitle?: string;
}

/** Video-style divider: small plain line + a tilted yellow tag, like the "I help ___" scene. */
const ChapterDivider = ({ chapter, title, subtitle }: ChapterDividerProps) => (
  <ScrollReveal direction="scale">
    <div className="flex min-h-[60svh] flex-col items-center justify-center gap-5 px-5 py-20 text-center">
      <span className="text-sm text-muted-foreground md:text-base">
        {String(chapter).padStart(2, "0")} — {subtitle ? <>{subtitle.replace(/\.+$/, "")}<span className="text-primary">.</span></> : null}
      </span>
      <h2 className="inline-block -rotate-3 rounded-lg bg-accent px-5 py-2 font-display text-[clamp(2rem,10vw,5.5rem)] leading-none text-accent-foreground shadow-[0_10px_24px_-10px_hsl(var(--foreground)/0.4)] transition-transform duration-500 hover:rotate-0">
        {title}
      </h2>
    </div>
  </ScrollReveal>
);

export default ChapterDivider;
