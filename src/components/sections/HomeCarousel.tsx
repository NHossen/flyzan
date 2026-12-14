"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HeroScene } from "@/components/hero/HeroScene";
import { categoryStyle, filterOrder, homeCards, type CardCategory } from "@/config/homeCards";
import { cn } from "@/lib/utils/cn";

type Filter = "all" | CardCategory;

export function HomeCarousel() {
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(0);

  const cards = useMemo(() => (filter === "all" ? homeCards : homeCards.filter((c) => c.category === filter)), [filter]);
  const n = cards.length;
  const go = (i: number) => setIndex(((i % n) + n) % n);
  const pick = (f: Filter) => {
    setFilter(f);
    setIndex(0);
  };

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % n), 4500);
    return () => clearInterval(t);
  }, [paused, n]);

  const round = "grid size-8 place-items-center rounded-full border border-line text-fg hover:border-primary";
  const chip = (active: boolean) =>
    cn(
      "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
      active ? "border-primary bg-primary text-white" : "border-line text-fg hover:border-primary",
    );
  const viewAll = filter === "all" ? "/visa" : categoryStyle[filter].viewAll;

  return (
    <section
      aria-labelledby="popular-title"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="flex flex-col gap-2"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 id="popular-title" className="font-heading text-2xl font-light text-fg sm:text-3xl">
            Popular right now <span className="border-b-2 border-primary font-semibold text-link">from Dubai</span>
          </h2>
          <p className="mt-1 text-sm text-muted">Student visas, tourist visas, scholarships, tours and flights</p>
        </div>
        <Link prefetch={false} href={viewAll} className="shrink-0 text-sm font-semibold text-link underline underline-offset-4">View all</Link>
      </div>

      <div role="group" aria-label="Filter by category" className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1 py-1">
        <button type="button" className={chip(filter === "all")} aria-pressed={filter === "all"} onClick={() => pick("all")}>All</button>
        {filterOrder.map((c) => (
          <button key={c} type="button" className={chip(filter === c)} aria-pressed={filter === c} onClick={() => pick(c)}>
            {categoryStyle[c].filter}
          </button>
        ))}
      </div>

      <div
        className="relative h-[clamp(220px,calc(58svh-240px),360px)] overflow-hidden"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        }}
      >
        {cards.map((c, i) => {
          let off = (i - index + n) % n;
          if (off > n / 2) off -= n;
          const far = Math.abs(off);
          const s = categoryStyle[c.category];
          const visible = far <= 2;
          return (
            <article
              key={c.id}
              aria-hidden={!visible}
              style={{
                transform: `translateX(calc(-50% + ${Math.sign(off) * [0, 64, 114][Math.min(far, 2)]}%)) scale(${1 - Math.min(far, 2) * 0.13})`,
                zIndex: 3 - Math.min(far, 3),
                visibility: far > 2 ? "hidden" : "visible",
              }}
              className="group absolute inset-y-0 left-1/2 w-[72%] overflow-hidden rounded-2xl text-white shadow-float transition-transform duration-500 md:w-[33%]"
            >
              {!visible ? null : c.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
              ) : (
                <HeroScene scene={c.scene} />
              )}
              <span className={cn("absolute left-3 top-3 rounded-md px-2 py-1 text-xs font-semibold", s.chip)}>{s.label}</span>

              {/* Resting caption */}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 px-4 pb-3 pt-10 transition-opacity duration-200 group-hover:opacity-0 group-focus-within:opacity-0">
                <span className="block text-xl font-semibold leading-tight">{c.title}</span>
                <span className="text-xs">{c.price}</span>
              </span>

              {/* Hover / focus panel in the category brand colour */}
              <div
                className={cn(
                  "absolute inset-0 flex translate-y-3 flex-col justify-end gap-2 p-4 opacity-0 backdrop-blur-[2px] transition-all duration-300",
                  "group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100",
                  s.overlay,
                )}
              >
                <p className="text-xs font-semibold uppercase tracking-wide opacity-80">{s.label} · {c.place}</p>
                <h3 className="text-xl font-semibold leading-tight">{c.title}</h3>
                <p className="line-clamp-3 text-sm leading-snug opacity-90">{c.description}</p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <p className="text-sm font-bold">
                    {c.price}
                    <span className="block text-[10px] font-normal opacity-75">Indicative, confirmed on quote</span>
                  </p>
                  {off === 0 ? (
                    <Link prefetch={false}
                      href={c.href}
                      aria-label={`Details: ${c.title}`}
                      className={cn("inline-flex h-9 items-center gap-1 rounded-full px-4 text-sm font-semibold transition-colors", s.button)}
                    >
                      Details <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  ) : (
                    <button type="button" onClick={() => go(i)} aria-label={`Show ${c.title}`} className={cn("inline-flex h-9 items-center gap-1 rounded-full px-4 text-sm font-semibold transition-colors", s.button)}>
                      View
                    </button>
                  )}
                </div>
              </div>

              {/* Touch devices have no hover: the centre card is a link, side cards bring themselves to the centre */}
              {off === 0 ? (
                <Link prefetch={false} href={c.href} tabIndex={-1} aria-hidden="true" className="absolute inset-0 hidden [@media(hover:none)]:block" />
              ) : (
                <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => go(i)} className="absolute inset-0 hidden [@media(hover:none)]:block" />
              )}
            </article>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-3 pb-2">
        <button type="button" onClick={() => go(index - 1)} aria-label="Previous card" className={round}><ChevronLeft className="size-4" aria-hidden="true" /></button>
        <span className="min-w-14 text-center text-xs font-medium tabular-nums text-muted" aria-live="off">{index + 1} / {n}</span>
        <button type="button" onClick={() => go(index + 1)} aria-label="Next card" className={round}><ChevronRight className="size-4" aria-hidden="true" /></button>
      </div>
    </section>
  );
}
