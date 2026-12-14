"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface PreferenceOption {
  value: string;
  label: string;
  hint?: string;
  badge?: string;
  disabled?: boolean;
}

interface Props {
  ariaLabel: string;
  buttonText: string;
  options: PreferenceOption[];
  value: string;
  onChange: (value: string) => void;
  footnote?: string;
  className?: string;
}

export function PreferenceMenu({ ariaLabel, buttonText, options, value, onChange, footnote, className }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex h-8 items-center gap-1 rounded-full px-2.5 text-[13px] font-semibold text-fg/85 transition-colors duration-200 hover:bg-brand/15 hover:text-link"
      >
        {buttonText}
        <ChevronDown className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")} aria-hidden="true" />
      </button>
      {open && (
        <div id={panelId} className="anim-pop absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-line bg-card p-2 text-fg shadow-float">
          <ul>
            {options.map((o) => (
              <li key={o.value}>
                <button
                  type="button"
                  disabled={o.disabled}
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors enabled:hover:bg-brand/12 disabled:cursor-not-allowed disabled:text-muted/60"
                >
                  <span>
                    <span className="block font-medium">{o.label}</span>
                    {o.hint && <span className="block text-xs text-muted">{o.hint}</span>}
                  </span>
                  {o.badge ? (
                    <span className="rounded-full bg-fg/10 px-2 py-0.5 text-[11px] font-medium text-muted">{o.badge}</span>
                  ) : value === o.value ? (
                    <Check className="size-4 text-link" aria-hidden="true" />
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
          {footnote && <p className="px-3 pb-2 pt-1 text-xs leading-relaxed text-muted">{footnote}</p>}
        </div>
      )}
    </div>
  );
}
