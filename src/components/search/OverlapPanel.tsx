"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * Pulls its content up so that `share` (default 60%) sits over the hero and the rest below it.
 * The CSS classes give a close first guess for server rendering (no layout jump); the measured
 * height then keeps the 60/40 split exact when the panel grows or shrinks (tabs, small screens).
 */
export function OverlapPanel({ children, share = 0.6, className = "" }: { children: ReactNode; share?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () => {
      el.style.marginTop = `-${Math.round(el.offsetHeight * share)}px`;
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, [share]);
  return (
    <div ref={ref} className={`-mt-[9.7rem] md:-mt-[4.75rem] ${className}`}>
      {children}
    </div>
  );
}
