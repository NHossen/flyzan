"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface CountryOption {
  slug: string;
  name: string;
  code: string;
}

interface Props {
  label: string;
  placeholder: string;
  value: string;
  options: CountryOption[];
  onChange: (slug: string) => void;
  error?: string;
}

export function CountryCombobox({ label, placeholder, value, options, onChange, error }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const uid = useId();
  const listId = `${uid}-list`;

  const selected = options.find((o) => o.slug === value);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? options.filter((o) => o.name.toLowerCase().includes(q) || o.code.toLowerCase() === q) : options;
  }, [options, query]);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onPointer = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  const choose = (slug: string) => {
    onChange(slug);
    setOpen(false);
    setQuery("");
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[active]) choose(filtered[active].slug);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={root} className={cn("relative min-w-0 flex-1", open && "z-50")}>
      <div className={cn("flex items-center gap-3 rounded-2xl border bg-field px-3 py-0.5 transition-colors hover:border-primary/60 focus-within:border-primary", error ? "border-red-400" : "border-line")}>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand/15 text-xs font-bold text-link" aria-hidden="true">
          {selected?.code ?? "··"}
        </span>
        <button
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={`${label}: ${selected ? selected.name : "none selected"}`}
          onClick={() => {
            setOpen((o) => !o);
            setActive(0);
          }}
          className="min-w-0 flex-1 text-left"
        >
          <span className="block text-[11px] font-semibold tracking-wide text-link">{label}</span>
          <span className={cn("block truncate text-sm", selected ? "font-medium text-fg" : "text-muted")}>{selected?.name ?? placeholder}</span>
        </button>
        {selected && (
          <button type="button" onClick={() => onChange("")} aria-label={`Clear ${label}`} className="grid size-7 shrink-0 place-items-center rounded-full bg-fg/10 text-muted hover:text-fg">
            <X className="size-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 px-2 text-xs font-medium text-red-600 dark:text-red-300" role="alert">{error}</p>}

      {open && (
        <div className="anim-pop absolute left-0 right-0 top-full z-[60] mt-2 overflow-hidden rounded-2xl border border-line bg-card shadow-float">
          <input
            ref={input}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Type to search…"
            aria-label={`Search ${label}`}
            aria-controls={listId}
            aria-activedescendant={filtered[active] ? `${uid}-o-${filtered[active].slug}` : undefined}
            className="w-full border-b border-line bg-transparent px-4 py-3 text-sm text-fg placeholder:text-muted focus:outline-none"
          />
          <ul id={listId} role="listbox" aria-label={label} className="max-h-64 overflow-y-auto py-1">
            {filtered.length === 0 && <li className="px-4 py-3 text-sm text-muted">No matches</li>}
            {filtered.map((o, i) => (
              <li key={o.slug} id={`${uid}-o-${o.slug}`} role="option" aria-selected={o.slug === value}>
                <button
                  type="button"
                  onClick={() => choose(o.slug)}
                  onMouseEnter={() => setActive(i)}
                  className={cn("flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-fg", i === active && "bg-brand/10", o.slug === value && "font-semibold")}
                >
                  <span className="grid h-6 w-8 place-items-center rounded bg-brand/15 text-[11px] font-bold text-link">{o.code}</span>
                  {o.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
