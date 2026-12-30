import { flushSync } from "react-dom";
import { lastPoint, reducedMotion } from "@/lib/clickEffects";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({ theme: "light", toggleTheme: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "light";
    return (localStorage.getItem("theme") as Theme) || "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const flip = () => setTheme(prev => (prev === "light" ? "dark" : "light"));
  /** The new theme opens in a circle from the button; browsers without View Transitions just switch. */
  const toggleTheme = () => {
    const at = lastPoint();
    if (!at || !document.startViewTransition || reducedMotion()) return flip();
    const root = document.documentElement;
    root.dataset.themeReveal = "";
    const next = theme === "light" ? "dark" : "light";
    const change = document.startViewTransition(() => {
      flushSync(flip);
      root.classList.toggle("dark", next === "dark");
    });
    const radius = Math.hypot(Math.max(at.x, innerWidth - at.x), Math.max(at.y, innerHeight - at.y));
    change.ready
      .then(() =>
        root.animate(
          {
            clipPath: [
              `circle(0px at ${at.x}px ${at.y}px)`,
              `circle(${radius}px at ${at.x}px ${at.y}px)`,
            ],
          },
          {
            duration: 620,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      )
      .catch(() => undefined);
    void change.finished.finally(() => delete root.dataset.themeReveal);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
