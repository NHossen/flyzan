"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CornerDownLeft, Search, X } from "lucide-react";
import { useEscape } from "@/hooks/useEscape";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn } from "@/lib/utils/cn";
import type { SearchItem } from "@/types";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: Props) {
  useScrollLock(open);
  useEscape(open, onClose);
  if (!open) return null;
  return <SearchDialog onClose={onClose} />;
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  // The search index is fetched only when the dialog opens, so it is not shipped inside every page.
  const [items, setItems] = useState<SearchItem[]>([]);
  useEffect(() => {
    let live = true;
    fetch("/search-index.json").then((r) => r.json()).then((d: SearchItem[]) => live && setItems(d)).catch(() => {});
    return () => { live = false; };
  }, []);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.filter((i) => i.group === "Popular").slice(0, 8);
    const tokens = q.split(/\s+/);
    return items
      .map((i) => {
        const hay = `${i.label} ${i.group} ${i.keywords ?? ""}`.toLowerCase();
        if (!tokens.every((t) => hay.includes(t))) return null;
        const score = (i.label.toLowerCase().startsWith(q) ? 0 : i.label.toLowerCase().includes(q) ? 1 : 2);
        return { i, score };
      })
      .filter((x): x is { i: SearchItem; score: number } => x !== null)
      .sort((a, b) => a.score - b.score)
      .slice(0, 10)
      .map((x) => x.i);
  }, [items, query]);

  const go = (item: SearchItem) => {
    onClose();
    router.push(item.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-3 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search Flyzan">
      <button type="button" aria-label="Close search" tabIndex={-1} onClick={onClose} className="absolute inset-0 cursor-default bg-[#06101e]/55 backdrop-blur-sm" />
      <div className="anim-pop relative w-full max-w-xl overflow-hidden rounded-3xl border border-line bg-card text-fg shadow-float">
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search className="size-5 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
            placeholder="Search visas, countries, services…"
            className="h-14 flex-1 bg-transparent text-base text-fg placeholder:text-muted focus:outline-none"
            autoComplete="off"
          />
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-brand/15 hover:text-link">
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <ul id="search-results" role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted">No matches. Try “visa”, “Canada” or “flights”.</li>}
          {results.map((r, idx) => (
            <li key={r.href + r.label} id={`sr-${idx}`} role="option" aria-selected={idx === active}>
              <button
                type="button"
                onClick={() => go(r)}
                onMouseEnter={() => setActive(idx)}
                className={cn("flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm transition-colors", idx === active ? "bg-brand/15 text-link" : "hover:bg-fg/5")}
              >
                <span className="font-medium">{r.label}</span>
                <span className="flex items-center gap-2 text-xs text-muted">
                  {r.group}
                  {idx === active && <CornerDownLeft className="size-3.5" aria-hidden="true" />}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
