"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { whatsappLink } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils/cn";

/** Official WhatsApp glyph (Simple Icons, CC0). lucide-react has no brand icons. */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const SHOW_AFTER = 280; // px scrolled before the scroll-to-top button appears
const RING_R = 21;
const RING_LEN = 2 * Math.PI * RING_R;

/**
 * Bottom-right stack on every page: scroll-to-top above, WhatsApp below.
 * Both buttons share one size and one column so they line up. The scroll button draws a
 * progress ring around itself and the arrow "takes off" when pressed. The WhatsApp button is
 * anchored to the bottom, so it never moves when the scroll button appears.
 */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [launch, setLaunch] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setShowTop(y > SHOW_AFTER);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      ring.current?.style.setProperty("stroke-dashoffset", String(RING_LEN * (1 - p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      setLaunch(true);
      window.setTimeout(() => setLaunch(false), 650);
    }
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={toTop}
        aria-label="Scroll to top"
        title="Back to top"
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
        className={cn(
          "group relative grid size-12 place-items-center rounded-full bg-card text-link shadow-float ring-1 ring-line transition-all duration-300 ease-[cubic-bezier(.2,.9,.3,1.3)] hover:-translate-y-0.5 hover:bg-brand hover:text-brand-fg active:scale-95",
          showTop ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "invisible translate-y-4 scale-50 opacity-0",
        )}
      >
        <svg viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
          <circle cx="24" cy="24" r={RING_R} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2.5" />
          <circle
            ref={ring}
            cx="24"
            cy="24"
            r={RING_R}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={RING_LEN}
            strokeDashoffset={RING_LEN}
            style={{ transition: "stroke-dashoffset 120ms linear" }}
          />
        </svg>
        <ArrowUp className={cn("relative size-5", launch && "fab-takeoff")} strokeWidth={2.25} aria-hidden="true" />
      </button>

      <div className="group pointer-events-auto relative">
        <span
          role="tooltip"
          className="pointer-events-none absolute right-[calc(100%+0.75rem)] top-1/2 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-lg bg-fg px-3 py-1.5 text-xs font-medium text-page opacity-0 shadow-lg transition-all duration-200 group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:translate-x-0 group-hover:opacity-100 sm:block"
        >
          Chat with us
        </span>
        <a
          href={whatsappLink(siteConfig.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="wa-fab grid size-12 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_28px_-10px_rgb(18_140_74/0.9)] transition-colors duration-200 hover:bg-whatsapp-hover"
        >
          <WhatsAppIcon className="size-6" />
        </a>
      </div>
    </div>
  );
}
