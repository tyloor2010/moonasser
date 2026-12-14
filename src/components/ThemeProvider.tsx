import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext, type Theme } from "./theme-context";

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme] = useState<Theme>("light");

  useEffect(() => {
    const root = document.documentElement;

    root.classList.add("theme-switching");
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    const t = window.setTimeout(
      () => root.classList.remove("theme-switching"),
      120,
    );
    return () => window.clearTimeout(t);
  }, [theme]);

  const setTheme = (_t: Theme) => {};
  const toggle = () => {};

  return (
    <ThemeContext.Provider value={{ theme, toggle, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
