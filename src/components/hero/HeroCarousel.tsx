"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { HeroSlide } from "@/config/homepage";
import { cn } from "@/lib/utils/cn";
import { HeroScene } from "./HeroScene";

const INTERVAL = 6500;

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const touchX = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const playing = !reduced && !userPaused && !hovering;

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearInterval(t);
  }, [playing, count]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured services"
      /* Desktop/tablet: about half of the first screen. Phones: a little shorter so the search form stays above the fold. */
      className="relative isolate h-[45svh] min-h-[340px] w-full overflow-hidden bg-surface-dark text-white"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setHovering(true)}
      onBlurCapture={() => setHovering(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {slides.map((s, i) => {
        const active = i === index;
        // Only the current and neighbouring slides load their images; the other banners wait until they are close.
        const near = active || i === (index + 1) % count || i === (index - 1 + count) % count;
        const title = "mt-2 max-w-xl font-heading text-2xl font-semibold leading-[1.15] text-balance sm:text-3xl lg:text-[2.5rem]";
        return (
          <div
            key={s.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={!active}
            className={cn("absolute inset-0 transition-opacity duration-700 ease-in-out", active ? "opacity-100" : "pointer-events-none opacity-0")}
          >
            {s.image ? (
              <>
                {near && <Image src={s.image.src} alt="" aria-hidden="true" fill sizes="10vw" quality={40} className="scale-110 object-cover opacity-60 blur-xl" />}
                <div className="absolute inset-x-0 bottom-40 top-2 md:bottom-20 md:top-0">
                  {near && <Image src={s.image.src} alt={active ? s.image.alt : ""} fill sizes="100vw" quality={75} priority={i === 0} className="object-contain" />}
                </div>
                <Link prefetch={false} href={s.cta.href} tabIndex={active ? 0 : -1} aria-label={`${s.cta.label}: ${s.eyebrow}`} className="absolute inset-0 z-[1]" />
                {i === 0 ? <h1 className="sr-only">{s.eyebrow}: {s.title}. {s.subtitle}</h1> : <p className="sr-only">{s.eyebrow}: {s.title}. {s.subtitle}</p>}
              </>
            ) : (
              <>
                <div className={cn("absolute inset-0 transition-transform duration-[6500ms] ease-out", active ? "scale-100" : "scale-[1.04]")}>
                  <HeroScene scene={s.scene} />
                </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#06101e]/85 via-[#06101e]/50 to-[#06101e]/5" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#06101e]/60 to-transparent" />
            <div
              className={cn(
                "container-x relative flex h-full flex-col justify-center pt-4 pb-40 md:pt-0 transition-all duration-700 ease-out md:pb-28",
                active ? "translate-y-0 opacity-100 delay-150" : "translate-y-2 opacity-0",
              )}
            >
              <p className="text-xs font-semibold text-primary sm:text-sm">{s.eyebrow}</p>
              {i === 0 ? <h1 className={title}>{s.title}</h1> : <p className={title}>{s.title}</p>}
              <p className="mt-2 hidden line-clamp-2 sm:[display:-webkit-box] max-w-md text-sm leading-relaxed text-white/80 sm:text-base">{s.subtitle}</p>
              <Link prefetch={false}
                href={s.cta.href}
                tabIndex={active ? 0 : -1}
                className="mt-4 inline-flex h-9 w-fit items-center rounded-full bg-brand px-5 text-sm font-semibold text-brand-fg shadow-[0_8px_22px_-10px_rgb(24_130_255/0.9)] transition-all duration-200 hover:-translate-y-px hover:bg-primary-hover"
              >
                {s.cta.label}
              </Link>
            </div>
              </>
            )}
          </div>
        );
      })}

      {/* Controls sit above the area where the search tabs overlap the hero */}
      <div className="container-x absolute inset-x-0 bottom-40 z-10 flex justify-end md:bottom-28">
        <div className="flex items-center gap-1.5 rounded-full bg-[#06101e]/55 p-1 backdrop-blur">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="hidden size-8 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/15 sm:grid">
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1.5 px-2" role="group" aria-label="Choose slide">
            {count > 9 ? (
              <span className="min-w-12 text-center text-xs font-medium tabular-nums text-white/85" aria-hidden="true">{index + 1} / {count}</span>
            ) : (
              slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === index}
                  className={cn("h-1.5 rounded-full transition-all duration-300", i === index ? "w-6 bg-primary" : "w-1.5 bg-white/45 hover:bg-white/80")}
                />
              ))
            )}
          </div>
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
            className="grid size-8 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/15"
          >
            {userPaused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="hidden size-8 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/15 sm:grid">
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live={playing ? "off" : "polite"}>
        Slide {index + 1} of {count}: {slides[index].title}
      </p>
    </section>
  );
}
