"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setReady(true);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button type="button" onClick={toggle} aria-label={dark ? "Activează tema luminoasă" : "Activează tema întunecată"} title={dark ? "Temă luminoasă" : "Temă întunecată"} className="grid h-10 w-10 place-items-center rounded-full border border-stone-200 bg-white/70 text-stone-700 backdrop-blur transition hover:scale-105 dark:border-white/10 dark:bg-white/5 dark:text-stone-200">
      {ready && dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}
