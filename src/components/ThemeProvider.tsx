import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  // Dark mode removed: the site is always light.
  const [theme] = useState<Theme>("light");

  useEffect(() => {
    const root = document.documentElement;
    // Kill every transition for a beat so the flip is instant, not a laggy cross-fade
    root.classList.add("theme-switching");
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    const t = window.setTimeout(() => root.classList.remove("theme-switching"), 120);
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

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
};
