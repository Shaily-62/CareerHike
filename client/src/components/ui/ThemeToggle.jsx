
import { useEffect, useState } from "react";
import { Sun, Moon, Monitor } from "lucide-react";

const themes = ["light", "dark", "system"];

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("careerhike-theme") || "system"
  );

  useEffect(() => {
    const root = document.documentElement;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const isDark =
        theme === "dark" ||
        (theme === "system" && systemDark.matches);

      root.classList.toggle("dark", isDark);
    };

    applyTheme();
    systemDark.addEventListener("change", applyTheme);

    localStorage.setItem("careerhike-theme", theme);

    return () => systemDark.removeEventListener("change", applyTheme);
  }, [theme]);

  const icons = {
    light: Sun,
    dark: Moon,
    system: Monitor,
  };

  const Icon = icons[theme];

  function cycleTheme() {
    const next = themes[(themes.indexOf(theme) + 1) % themes.length];
    setTheme(next);
  }

  return (
    <button
      onClick={cycleTheme}
      title={`Theme: ${theme}`}
      aria-label={`Current theme: ${theme}. Click to change theme.`}
      className="rounded-xl border border-[var(--border)] p-3 text-[var(--text-primary)] hover:bg-[var(--surface)]"
    >
      <Icon size={18} />
    </button>
  );
}
