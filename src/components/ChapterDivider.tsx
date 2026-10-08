import ScrollReveal from "./ScrollReveal";

interface ChapterDividerProps {
  chapter: number;
  title: string;
  subtitle?: string;
}

const ChapterDivider = ({ chapter, title, subtitle }: ChapterDividerProps) => {
  return (
    <ScrollReveal direction="scale">
      <div className="relative py-20 md:py-28 flex items-center justify-center overflow-hidden">
        <div className="absolute left-0 top-1/2 w-1/4 h-px bg-gradient-to-r from-transparent to-primary/60" />
        <div className="absolute right-0 top-1/2 w-1/4 h-px bg-gradient-to-l from-transparent to-primary/60" />

        <div className="relative z-10 text-center px-5 sm:px-8 max-w-full">
          <span className="block font-mono-tech text-[10px] tracking-[0.5em] uppercase text-primary/70 mb-4">
            ● Chapter {String(chapter).padStart(2, "0")}
          </span>
          <h2 className="font-display text-[clamp(2.25rem,12vw,3rem)] md:text-7xl break-words lg:text-8xl text-foreground leading-[0.9]">
            {title.toUpperCase()}
          </h2>
          {subtitle && (
            <p
              className="mt-4 font-handwritten text-2xl md:text-3xl text-primary inline-block"
              style={{ transform: "rotate(-2deg)" }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </ScrollReveal>
  );
};

export default ChapterDivider;
