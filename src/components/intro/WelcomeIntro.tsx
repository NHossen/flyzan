"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { HeroScene } from "@/components/hero/HeroScene";
import { whatsappLink } from "@/config/brand";
import { introOffer, introSlides, introVersion } from "@/config/intro";
import { useEscape } from "@/hooks/useEscape";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn } from "@/lib/utils/cn";

const KEY = `flyzan-intro-${introVersion}`;

/**
 * One-time welcome popup. It renders nothing on the server and only opens after the page is idle,
 * so it never delays first paint, hurts LCP or hides content from search engines.
 */
export function WelcomeIntro() {
  const [open, setOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(KEY) === "1";
    } catch {}
    if (seen) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    let t: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      t = setTimeout(() => setOpen(true), 900);
    };
    const id = w.requestIdleCallback ? w.requestIdleCallback(show, { timeout: 2500 }) : (setTimeout(show, 1200) as unknown as number);
    return () => {
      w.cancelIdleCallback?.(id);
      if (t) clearTimeout(t);
    };
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
  }, []);

  useScrollLock(open);
  useEscape(open, close);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setSlide((s) => (s + 1) % introSlides.length), 2800);
    return () => clearInterval(t);
  }, [open]);

  // Keep keyboard focus inside the dialog
  const trap = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const f = dialogRef.current.querySelectorAll<HTMLElement>("a[href],button");
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!open) return null;
  const o = introOffer;
  const cur = introSlides[slide];

  return (
    <div className="fixed inset-0 z-[90] grid place-items-center p-3 sm:p-6" onKeyDown={trap}>
      <button type="button" aria-label="Close welcome offer" tabIndex={-1} onClick={close} className="intro-backdrop absolute inset-0 bg-[#0c1626]/70 backdrop-blur-sm" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="intro-title"
        className="intro-card relative grid max-h-[92svh] w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white text-[#0f1b2d] shadow-2xl md:grid-cols-[1.05fr_1fr] dark:bg-[#13233a] dark:text-[#eef4fb]"
      >
        {/* Photo / illustration carousel */}
        <div className="relative hidden min-h-[420px] overflow-hidden bg-[#0c1626] text-white md:block" aria-hidden="true">
          {introSlides.map((s, i) => (
            <div key={s.title} className={cn("absolute inset-0 transition-opacity duration-700", i === slide ? "opacity-100" : "opacity-0")}>
              {s.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.image} alt="" decoding="async" className="size-full object-cover" />
              ) : (
                <HeroScene scene={s.scene} />
              )}
            </div>
          ))}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-6 pb-6 pt-24">
            <p className="font-heading text-3xl font-bold italic tracking-tight">{cur.title}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-white/90">{cur.caption}</p>
            <div className="mt-3 flex gap-1.5">
              {introSlides.map((s, i) => (
                <span key={s.title} className={cn("h-1.5 rounded-full transition-all", i === slide ? "w-8 bg-[#ffd54a]" : "w-1.5 bg-white/50")} />
              ))}
            </div>
          </div>
        </div>

        {/* Offer */}
        <div className="relative flex flex-col gap-4 overflow-y-auto p-6 sm:p-9">
          <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-[#dbe6f2] bg-white text-[#0f1b2d] shadow-sm hover:border-[#1882ff] dark:border-[#243750] dark:bg-[#0e1b2e] dark:text-white">
            <X className="size-5" aria-hidden="true" />
          </button>
          <div className="pr-10">
            <h2 id="intro-title" className="font-heading text-3xl font-bold text-[#1b283c] dark:text-white">{o.title}</h2>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#52637c] dark:text-[#9db0c7]">{o.subtitle}</p>
          </div>

          <div className="rounded-2xl bg-[#ffd54a] p-4 text-[#1b283c]">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em]">{o.eyebrow}</p>
            <p className="mt-1 font-heading text-xl font-semibold leading-snug">{o.headline}</p>
          </div>

          <ul className="flex flex-col gap-2 text-sm">
            {o.points.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-[#1882ff]" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-1 flex flex-col gap-2 sm:flex-row">
            <a
              href={whatsappLink(o.primary.message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-[#1882ff] px-5 text-sm font-bold uppercase tracking-wide text-white shadow-lg transition-colors hover:bg-[#0f6be8]"
            >
              {o.primary.label}
            </a>
            <Link
              href={o.secondary.href}
              onClick={close}
              className="inline-flex h-12 items-center justify-center rounded-xl border border-[#1b283c]/20 px-5 text-sm font-semibold transition-colors hover:border-[#1882ff] hover:text-[#1882ff] dark:border-white/25"
            >
              {o.secondary.label}
            </Link>
          </div>
          <p className="text-[11px] leading-snug text-[#52637c] dark:text-[#9db0c7]">{o.terms}</p>
        </div>
      </div>
    </div>
  );
}
