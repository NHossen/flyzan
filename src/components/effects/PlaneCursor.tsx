"use client";

import { useEffect, useRef, useState } from "react";

/** Paper plane drawn pointing right (0°), so rotation = direction of travel. */
function Plane({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 26 24" className={className} aria-hidden="true" focusable="false">
      <path d="M2.5 3.2 24 12 2.5 20.8 7.8 12Z" fill="#1882ff" stroke="#1b283c" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M7.8 12 24 12 2.5 20.8Z" fill="#0f6be8" stroke="#1b283c" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

interface Burst {
  id: number;
  x: number;
  y: number;
}

const INTERACTIVE = "a[href],button,[role='button'],summary,label,select,[data-cursor='hover']";
const TEXT = "input:not([type='checkbox']):not([type='radio']):not([type='button']):not([type='submit']),textarea,[contenteditable='true']";

/**
 * Custom cursor: a small paper plane that follows the pointer and turns toward where it is going.
 * Over links and buttons it grows and shows a ring. On click, a plane flies one loop around the
 * click point and draws a dashed circle behind it.
 *
 * Only active for mouse-like pointers and when reduced motion is not requested; otherwise the
 * normal cursor stays. Over text fields the normal text cursor is used.
 */
export function PlaneCursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduce.matches);
    sync();
    fine.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("plane-cursor");

    let x = -100, y = -100, tx = -100, ty = -100;
    let angle = -20, target = -20;
    let px = 0, py = 0;
    let raf = 0;
    let seen = false;
    const timers: number[] = [];

    const tick = () => {
      x += (tx - x) * 0.3;
      y += (ty - y) * 0.3;
      const d = ((target - angle + 540) % 360) - 180;
      angle += d * 0.2;
      if (wrap.current) wrap.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (body.current) body.current.style.transform = `rotate(${angle}deg)`;
      raf = requestAnimationFrame(tick);
    };

    const setState = (key: string, on: boolean) => wrap.current?.toggleAttribute(key, on);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        seen = true;
        x = tx;
        y = ty;
        px = tx;
        py = ty;
        setState("data-visible", true);
      }
      const dx = tx - px, dy = ty - py;
      if (dx * dx + dy * dy > 36) {
        target = (Math.atan2(dy, dx) * 180) / Math.PI;
        px = tx;
        py = ty;
      }
      const el = e.target as Element | null;
      setState("data-hover", !!el?.closest?.(INTERACTIVE));
      setState("data-text", !!el?.closest?.(TEXT));
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      setState("data-down", true);
      const id = ++idRef.current;
      setBursts((b) => [...b.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      timers.push(window.setTimeout(() => setBursts((b) => b.filter((i) => i.id !== id)), 1100));
    };
    const onUp = () => setState("data-down", false);
    const onLeave = () => setState("data-visible", false);
    const onEnter = () => seen && setState("data-visible", true);

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.documentElement.addEventListener("pointerenter", onEnter);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      root.classList.remove("plane-cursor");
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeEventListener("pointerenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true">
      <div ref={wrap} className="plane-cursor-wrap">
        <span className="plane-cursor-ring" />
        <div ref={body} className="plane-cursor-body">
          <Plane className="plane-cursor-icon" />
        </div>
      </div>

      {bursts.map((b) => (
        <span key={b.id} className="plane-burst" style={{ left: b.x, top: b.y }}>
          <span className="plane-burst-ring" />
          <svg className="plane-burst-trail" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="26" fill="none" stroke="#1882ff" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 6" pathLength="100" />
          </svg>
          <span className="plane-burst-orbit">
            <Plane className="plane-burst-plane" />
          </span>
        </span>
      ))}
    </div>
  );
}
