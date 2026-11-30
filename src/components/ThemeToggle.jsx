import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";
 
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") ?? "dark";
    } catch {
      return "dark";
    }
  });
 
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage blocked, theme just won't persist */
    }
  }, [theme]);
 
  const isLight = theme === "light";
 
  return (
    <button
      type="button"
      onClick={() => setTheme(isLight ? "dark" : "light")}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-accent text-lg transition duration-300 hover:scale-110 hover:shadow-[0_0_25px_var(--color-accent)] ${
        isLight ? "bg-white text-accent" : "bg-accent text-black"
      }`}
    >
      {isLight ? <FaSun /> : <FaMoon />}
    </button>
  );
}
 