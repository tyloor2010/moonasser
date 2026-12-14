import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource/archivo-black/latin-400.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./index.css";
import Lenis from "lenis";

let lenis: Lenis | null = null;
const finePointer = window.matchMedia("(pointer: fine)").matches;
if (
  finePointer &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  lenis = new Lenis({
    lerp: 0.09,
    wheelMultiplier: 0.45,
    smoothWheel: true,
    syncTouch: false,
    autoToggle: true,
    prevent: (node) =>
      !!node.closest?.('[role="dialog"], .fixed, [data-lenis-prevent]'),
  });
  const raf = (t: number) => {
    lenis.raf(t);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
  (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
}

createRoot(document.getElementById("root")!).render(<App />);

document.addEventListener("click", (e) => {
  const a = (e.target as HTMLElement)?.closest?.(
    'a[href^="#"]',
  ) as HTMLAnchorElement | null;
  if (!a) return;
  const id = a.getAttribute("href")!.slice(1);
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  e.preventDefault();
  const top = el.getBoundingClientRect().top + window.scrollY;
  const far = Math.abs(top - window.scrollY) > window.innerHeight * 1.5;
  history.replaceState(null, "", `#${id}`);
  if (!far)
    return lenis
      ? lenis.scrollTo(top)
      : window.scrollTo({ top, behavior: "smooth" });
  const root = document.getElementById("root")!;
  root.style.transition = "opacity 140ms ease";
  root.style.opacity = "0";
  setTimeout(() => {
    if (lenis) lenis.scrollTo(top, { immediate: true });
    else window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
    requestAnimationFrame(() => {
      root.style.opacity = "1";
    });
  }, 140);
});
