"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Icon } from "@/components/shared/Icon";
import { cn } from "@/lib/utils/cn";
import type { NavItem, SidebarItem } from "@/types";

interface Props {
  items: SidebarItem[];
  expanded: boolean;
  groups: NavItem[];
  onToggle: () => void;
}

function isActive(item: SidebarItem, pathname: string): boolean {
  if (item.href.includes("#")) return false;
  if (item.exact) return pathname === item.href;
  const prefixes = [item.href, ...(item.alsoActiveFor ?? [])];
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function Sidebar({ items, groups, expanded, onToggle }: Props) {
  const pathname = usePathname();
  const [tip, setTip] = useState<{ label: string; top: number } | null>(null);

  const showTip = (label: string, el: HTMLElement) => {
    if (expanded) return;
    const r = el.getBoundingClientRect();
    setTip({ label, top: r.top + r.height / 2 });
  };

  return (
    <>
      <aside
        aria-label="Primary"
        className="fixed inset-y-0 left-0 z-40 hidden w-[var(--sidebar-width)] flex-col border-r border-line bg-white text-secondary dark:bg-[#263a47] dark:text-white transition-[width] duration-200 ease-out md:flex"
      >
        <div className={cn("flex h-24 shrink-0 items-center mx-5 border-b border-line dark:border-white/15", expanded ? "px-2 py-5" : "justify-center")}>
          {expanded ? <BrandLogo variant="light" size="md" /> : <BrandLogo variant="mark" size="sm" />}
        </div>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-label={expanded ? "Collapse navigation" : "Expand navigation"}
          className="absolute -right-5 top-[82px] z-10 grid size-9 place-items-center rounded-lg border border-line bg-white text-secondary transition-colors hover:bg-[#e6f4fe] dark:bg-[#263a47] dark:text-white dark:hover:bg-[#31505f]"
        >
          {expanded ? <ChevronLeft className="size-4" aria-hidden="true" /> : <ChevronRight className="size-4" aria-hidden="true" />}
        </button>

        <nav className="scrollbar-none flex-1 overflow-y-auto overflow-x-hidden px-3 py-5" aria-label="Sections">
          <ul className="flex flex-col gap-0.5">
            {items.map((item) => {
              const active = isActive(item, pathname);
              const sub = groups.find((g) => g.href === item.href)?.groups?.flatMap((g) => g.links) ?? [];
              return (
                <li key={item.label} className={cn("relative", item.label === "About" && "mt-3 border-t border-line dark:border-white/15 pt-3")}>
                  <Link prefetch={false}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-label={expanded ? undefined : item.label}
                    onMouseEnter={(e) => showTip(item.label, e.currentTarget)}
                    onMouseLeave={() => setTip(null)}
                    onFocus={(e) => showTip(item.label, e.currentTarget)}
                    onBlur={() => setTip(null)}
                    className={cn(
                      "group flex h-11 items-center gap-3.5 rounded-lg px-3 text-sm font-medium transition-colors",
                      expanded ? "" : "justify-center px-0",
                      active ? "bg-brand/20 text-link dark:bg-white/15 dark:text-white" : "text-secondary/85 hover:bg-brand/10 hover:text-link dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-white",
                    )}
                  >
                    <Icon name={item.icon} className="size-[18px] shrink-0" />
                    {expanded && <span className="truncate">{item.label}</span>}
                  </Link>
                  {expanded && sub.length > 0 && (
                    <details className={cn("group/sub", item.label === "About" && "[&>summary]:top-5")}>
                      <summary aria-label={`${item.label} pages`} className="absolute right-1 top-2 grid size-7 cursor-pointer list-none place-items-center rounded text-muted hover:text-link dark:text-white/50 dark:hover:text-white">
                        <ChevronRight className="size-3.5 transition-transform group-open/sub:rotate-90" aria-hidden="true" />
                      </summary>
                      <ul className="ml-9 border-l border-line dark:border-white/15 pl-2">
                        {sub.map((l) => (
                          <li key={l.href + l.label}>
                            <Link prefetch={false} href={l.href} className="block py-1 text-xs text-muted hover:text-link dark:text-white/70 dark:hover:text-white">{l.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {tip && !expanded && (
        <div
          role="tooltip"
          style={{ top: tip.top }}
          className="pointer-events-none fixed left-[calc(var(--sidebar-width)+10px)] z-[55] hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-fg px-3 py-1.5 text-xs font-medium text-page shadow-lg md:block"
        >
          {tip.label}
        </div>
      )}
    </>
  );
}
