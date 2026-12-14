import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const links = [
  ["Work", "#work"],
  ["Skills", "#skills"],
  ["Videos", "#videos"],
  ["Designs", "/designs"],
] as const;

const SiteNav = () => {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(() => window.scrollY > 10);
  useEffect(() => {
    const on = () => setShown(window.scrollY > 10);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b-2 border-reel-ink bg-reel-paper font-reel transition-[transform,opacity] duration-300 ${shown || open ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <a
          href="#top"
          className="text-base font-black tracking-tight text-reel-ink"
        >
          Mohamed<span className="text-reel-red">.</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-bold text-reel-ink md:flex">
          {links.map(([l, h]) =>
            h.startsWith("/") ? (
              <Link key={l} to={h} className="hover:text-reel-red">
                {l}
              </Link>
            ) : (
              <a key={l} href={h} className="hover:text-reel-red">
                {l}
              </a>
            ),
          )}
          <a
            href="#contact"
            className="rounded-md border-2 border-reel-ink bg-reel-yellow px-3 py-1 shadow-[3px_3px_0_hsl(var(--reel-ink))] transition-transform hover:-translate-y-0.5"
          >
            DM me
          </a>
        </nav>
        <button
          onClick={() => setOpen(!open)}
          className="text-sm font-black text-reel-ink md:hidden"
          aria-label="Menu"
        >
          {open ? "close" : "menu"}
        </button>
      </div>
      {open && (
        <nav className="flex h-[calc(100svh-3.5rem)] flex-col justify-center overflow-y-auto border-t-2 border-reel-ink bg-reel-red px-6 py-6 md:hidden">
          {[...links, ["Contact", "#contact"] as const].map(([l, h], i) => {
            const cls = "intro-rise py-2 text-4xl font-black text-reel-paper";
            const st = { animationDelay: `${i * 50}ms` };
            return h.startsWith("/") ? (
              <Link key={l} to={h} className={cls} style={st}>
                {l}
              </Link>
            ) : (
              <a
                key={l}
                href={h}
                onClick={() => setOpen(false)}
                className={cls}
                style={st}
              >
                {l}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default SiteNav;
