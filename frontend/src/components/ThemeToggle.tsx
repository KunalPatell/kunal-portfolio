"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { sound } from "@/lib/sound";

export type ThemeMode = "dark" | "light";

export function getActiveTheme(): ThemeMode {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

export function applyTheme(next: ThemeMode) {
  const root = document.documentElement;
  if (next === "light") {
    root.classList.remove("dark");
    root.classList.add("light");
  } else {
    root.classList.remove("light");
    root.classList.add("dark");
  }
  try {
    localStorage.setItem("theme", next);
  } catch {
    // ignore storage errors in private browsing
  }
  window.dispatchEvent(new CustomEvent<ThemeMode>("theme-changed", { detail: next }));
}

export function toggleTheme(): ThemeMode {
  const next: ThemeMode = getActiveTheme() === "dark" ? "light" : "dark";
  applyTheme(next);
  return next;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    setTheme(getActiveTheme());
    const onChanged = (e: Event) => {
      const custom = e as CustomEvent<ThemeMode>;
      setTheme(custom.detail || getActiveTheme());
    };
    window.addEventListener("theme-changed", onChanged);
    return () => window.removeEventListener("theme-changed", onChanged);
  }, []);

  const handleToggle = () => {
    sound.playClick();
    setTheme(toggleTheme());
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={theme === "dark" ? "Switch to blueprint light mode" : "Switch to cyber dark mode"}
      title={theme === "dark" ? "Switch to Blueprint Light Mode" : "Switch to Cyber Dark Mode"}
      className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 hover:border-[#9ed8ff]/40 hover:text-white transition-all"
    >
      {theme === "dark" ? (
        <Sun className="h-3.5 w-3.5 text-amber-300" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-blue-700" />
      )}
    </button>
  );
}
