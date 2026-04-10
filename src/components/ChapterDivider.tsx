interface ChapterDividerProps {
  chapter: number;
  title: string;
  subtitle?: string;
}

const ChapterDivider = ({ chapter, title, subtitle }: ChapterDividerProps) => {
  return (
    <div className="relative py-16 flex items-center justify-center overflow-hidden">
      {/* Neon line left */}
      <div className="absolute left-0 top-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-primary/50 to-primary/80" />
      
      {/* Center content */}
      <div className="relative z-10 text-center px-8">
        <span className="block text-xs tracking-[0.4em] uppercase text-primary/60 mb-2 font-mono">
          Chapter {String(chapter).padStart(2, '0')}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold">
          <span className="glow-text">{title}</span>
        </h2>
        {subtitle && (
          <p className="mt-2 text-muted-foreground text-sm italic max-w-md mx-auto">
            {subtitle}
          </p>
        )}
      </div>
      
      {/* Neon line right */}
      <div className="absolute right-0 top-1/2 w-1/3 h-px bg-gradient-to-l from-transparent via-secondary/50 to-secondary/80" />
      
      {/* Glow dot center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full blur-sm opacity-0" />
    </div>
  );
};

export default ChapterDivider;
