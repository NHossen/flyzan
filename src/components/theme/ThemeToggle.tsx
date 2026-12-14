"use client";

import { Moon, Sun } from "lucide-react";
import { THEME_KEY } from "@/config/theme";
import { cn } from "@/lib/utils/cn";

/**
 * Light/dark switch. The current theme lives on <html class="dark"> (set before first paint by
 * THEME_INIT_SCRIPT in layout.tsx), so this button never needs React state and cannot cause a
 * hydration mismatch: both icons render and CSS shows the right one.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    root.style.colorScheme = next ? "dark" : "light";
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {
      /* storage unavailable: the choice lasts for this visit only */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className={cn(
        "relative grid size-9 shrink-0 place-items-center rounded-full text-fg/75 transition-colors duration-200 focus-visible:outline-offset-2",
        className,
      )}
    >
      <Sun className="size-[18px] transition-transform duration-300 dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-[18px] transition-transform duration-300 dark:block" aria-hidden="true" />
    </button>
  );
}
