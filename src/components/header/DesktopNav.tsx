"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { menuItem, menuPanel, navPill } from "./navStyles";
import type { NavItem } from "@/types";

function isActive(item: NavItem, pathname: string) {
  if (item.href === "/") return pathname === "/";
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function DesktopNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const root = useRef<HTMLElement>(null);

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
  };
  const openNow = (id: string) => {
    cancel();
    setOpen(id);
  };
  const closeSoon = () => {
    cancel();
    timer.current = setTimeout(() => setOpen(null), 140);
  };
  const close = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(null);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const tier1 = items.filter((i) => i.tier === 1);
  const tier2 = items.filter((i) => i.tier === 2);

  const renderItem = (item: NavItem, visibility: string) => {
    const active = isActive(item, pathname);
    const groups = item.groups ?? [];
    const hasMenu = groups.length > 0 && !(item.href === "/" );
    const mega = groups.length > 1;
    const expanded = open === item.href;
    const panelId = `menu-${item.label.replace(/\s+/g, "-").toLowerCase()}`;

    return (
      <li
        key={item.href}
        className={cn("relative", visibility)}
        onMouseEnter={() => hasMenu && openNow(item.href)}
        onMouseLeave={() => hasMenu && closeSoon()}
        onBlur={(e) => {
          if (hasMenu && !e.currentTarget.contains(e.relatedTarget as Node)) closeSoon();
        }}
      >
        <div className={cn("flex items-center rounded-full", navPill.base, active ? navPill.active : navPill.idle)}>
          <Link prefetch={false}
            href={item.href}
            aria-current={active ? "page" : undefined}
            onClick={close}
            className={cn("whitespace-nowrap py-1 text-[13px] font-medium", hasMenu ? "pl-2.5 pr-0" : "px-2.5")}
          >
            {item.label}
          </Link>
          {hasMenu && (
            <button
              type="button"
              aria-label={`${item.label} menu`}
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setOpen(expanded ? null : item.href)}
              className="grid h-6 w-5 place-items-center rounded-full opacity-70 transition-opacity hover:opacity-100"
            >
              <ChevronDown className={cn("size-3 transition-transform duration-200", expanded && "rotate-180")} aria-hidden="true" />
            </button>
          )}
        </div>

        {hasMenu && expanded && (
          <div
            id={panelId}
            className={cn(
              "absolute z-50 pt-2",
              mega ? (groups.length > 2 ? "left-0 top-full w-[52rem] max-w-[calc(100vw-2rem)]" : "left-0 top-full w-[34rem] max-w-[calc(100vw-2rem)]") : "left-0 top-full w-60",
            )}
          >
            <div className={cn(menuPanel, "max-h-[min(34rem,calc(100svh-4.5rem))] overflow-y-auto p-2")}>
              <div className={cn("grid gap-3", mega ? (groups.length > 2 ? "md:grid-cols-[0.9fr_1fr_1fr]" : "md:grid-cols-[0.8fr_1.2fr]") : "")}>
                {groups.map((g, gi) => (
                  <div key={gi}>
                    {g.title && <p className="mb-1 px-2.5 text-xs font-semibold text-link">{g.title}</p>}
                    <ul className={cn(g.links.length > 6 ? "grid gap-x-1 sm:grid-cols-2" : "")}>
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <Link prefetch={false} href={l.href} onClick={close} className={menuItem}>
                            <span className="font-medium">{l.label}</span>
                            {l.description && <span className="block text-[11px] leading-snug text-muted">{l.description}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {g.viewAll && (
                      <Link prefetch={false} href={g.viewAll.href} onClick={close} className="mt-1 inline-block px-2.5 text-xs font-semibold text-link hover:underline">
                        {g.viewAll.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </li>
    );
  };

  return (
    <nav ref={root} aria-label="Main" className="hidden min-w-0 items-center @4xl:flex">
      <ul className="flex items-center">
        {tier1.map((i) => renderItem(i, ""))}
        {tier2.length > 0 && (
          <li
            className="relative"
            onMouseEnter={() => openNow("__more")}
            onMouseLeave={closeSoon}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) closeSoon();
            }}
          >
            <button
              type="button"
              aria-expanded={open === "__more"}
              aria-controls="menu-more"
              onClick={() => setOpen(open === "__more" ? null : "__more")}
              className={cn("flex items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-medium", navPill.base, open === "__more" ? navPill.active : navPill.idle)}
            >
              More <ChevronDown className={cn("size-3.5 transition-transform", open === "__more" && "rotate-180")} aria-hidden="true" />
            </button>
            {open === "__more" && (
              <div id="menu-more" className="absolute left-0 top-full z-50 w-64 pt-2">
                <ul className={cn(menuPanel, "p-2")}>
                  {tier2.map((i) => (
                    <li key={i.href}>
                      <Link prefetch={false} href={i.href} onClick={close} className={cn(menuItem, "font-medium")}>
                        {i.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        )}
      </ul>
    </nav>
  );
}
