"use client";

import { useEffect } from "react";

const SELECTOR = "#main section, #main article > *, #main [data-reveal]";

/**
 * Fades content blocks in as they scroll into view. Only blocks that start below the fold are
 * hidden first, so nothing above the fold flashes. Skipped when reduced motion is requested.
 * Grid lists inside a block get a short stagger.
 */
export function RevealOnScroll({ routeKey }: { routeKey: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.getElementById("main");
    if (!main) return;

    const all = Array.from(main.querySelectorAll<HTMLElement>(SELECTOR));
    const set = new Set(all);
    // keep outermost blocks only, so nested sections do not animate twice
    const targets = all.filter((el) => {
      let p = el.parentElement;
      while (p && p !== main) {
        if (set.has(p)) return false;
        p = p.parentElement;
      }
      return true;
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).classList.add("reveal-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );

    const fold = window.innerHeight * 0.92;
    for (const el of targets) {
      if (el.getBoundingClientRect().top < fold) continue;
      el.classList.add("reveal");
      el.querySelectorAll<HTMLElement>(":scope ul > li, :scope ol > li, :scope dl > div").forEach((li, i) => {
        li.style.setProperty("--i", String(Math.min(i, 8)));
      });
      io.observe(el);
    }

    return () => {
      io.disconnect();
      for (const el of targets) el.classList.remove("reveal", "reveal-in");
    };
  }, [routeKey]);

  return null;
}
