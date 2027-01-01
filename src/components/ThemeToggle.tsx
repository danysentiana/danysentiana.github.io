import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/hooks/useLanguage";

/** Switches the theme; the new one opens as a circle from the button (see "Theme switch" in index.css). */
const ThemeToggle = ({ className = "" }: { className?: string }) => {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "system" ? matchMedia("(prefers-color-scheme: dark)").matches : theme === "dark";

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const switchTheme = () => {
      root.classList.toggle("dark", !isDark);
      root.classList.toggle("light", isDark);
      flushSync(() => setTheme(isDark ? "light" : "dark"));
    };

    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      switchTheme();
      return;
    }

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    // Percentages, so the position does not depend on how the browser scales pixels.
    root.style.setProperty("--theme-x", `${((left + width / 2) / innerWidth) * 100}%`);
    root.style.setProperty("--theme-y", `${((top + height / 2) / innerHeight) * 100}%`);
    document.startViewTransition(switchTheme);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.toggleTheme}
      className={`grid place-items-center rounded-md transition-colors hover:text-brand ${className}`}
    >
      {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </button>
  );
};

export default ThemeToggle;
