"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors duration-300 hover:border-teal hover:text-teal"
    >
      <Sun
        className="absolute h-4 w-4 transition-all duration-300"
        style={{
          opacity: theme === "light" ? 1 : 0,
          transform: theme === "light" ? "scale(1) rotate(0deg)" : "scale(0.5) rotate(90deg)",
        }}
      />
      <Moon
        className="absolute h-4 w-4 transition-all duration-300"
        style={{
          opacity: theme === "dark" ? 1 : 0,
          transform: theme === "dark" ? "scale(1) rotate(0deg)" : "scale(0.5) rotate(-90deg)",
        }}
      />
    </button>
  );
}
