import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

/** Plays a one-shot entrance class (from the intro's keyframes) when scrolled into view. */
const Reveal = ({ children, anim = "intro-rise", delay = 0, className = "", style }: { children: ReactNode; anim?: string; delay?: number; className?: string; style?: CSSProperties }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`${className} ${seen ? anim : "opacity-0"}`} style={{ animationDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
};

export default Reveal;
