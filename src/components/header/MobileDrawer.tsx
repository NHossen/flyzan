"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, MessageCircle, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { brandConfig, whatsappLink } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { useEscape } from "@/hooks/useEscape";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn } from "@/lib/utils/cn";
import type { NavItem } from "@/types";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { menuItem, navPill } from "./navStyles";
import { CurrencyMenu, LanguageMenu } from "./Preferences";

interface Props {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}

export function MobileDrawer({ open, onClose, items }: Props) {
  const pathname = usePathname();
  useScrollLock(open);
  useEscape(open, onClose);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-page text-fg" role="dialog" aria-modal="true" aria-label="Site navigation">
      {/* backdrop click target (drawer is full screen, so this covers the safe-area edges) */}
      <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-3">
        <BrandLogo variant="light" size="sm" />
        <div className="flex items-center gap-1">
        <ThemeToggle />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid size-9 place-items-center rounded-full bg-brand/15 text-link transition-colors hover:bg-brand/25"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        </div>
      </div>

      <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
        <ul className="divide-y divide-line">
          {items.map((item) => {
            const groups = item.groups ?? [];
            const expandable = groups.length > 0 && item.href !== "/";
            const isOpen = expanded === item.href;
            if (!expandable) {
              return (
                <li key={item.href}>
                  <Link prefetch={false} href={item.href} onClick={onClose} aria-current={pathname === item.href ? "page" : undefined} className={cn("my-1 flex h-12 items-center rounded-xl px-3 text-base font-medium", navPill.base, pathname === item.href ? navPill.active : navPill.idle)}>
                    {item.label}
                  </Link>
                </li>
              );
            }
            const id = `m-${item.label.replace(/\s+/g, "-").toLowerCase()}`;
            return (
              <li key={item.href}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setExpanded(isOpen ? null : item.href)}
                  className={cn("my-1 flex h-12 w-full items-center justify-between rounded-xl px-3 text-left text-base font-medium", navPill.base, isOpen || pathname.startsWith(item.href + "/") ? "bg-brand/15 text-link dark:text-white" : navPill.idle)}
                >
                  {item.label}
                  <ChevronDown className={cn("size-5 opacity-70 transition-transform duration-200", isOpen && "rotate-180")} aria-hidden="true" />
                </button>
                {isOpen && (
                  <div id={id} className="pb-4">
                    <Link prefetch={false} href={item.href} onClick={onClose} className="mb-1 block rounded-xl px-3 py-2.5 text-sm font-semibold text-link transition-colors hover:bg-brand/10">
                      All {item.label.toLowerCase()}
                    </Link>
                    {groups.map((g, gi) => (
                      <div key={gi} className="mt-2">
                        {g.title && <p className="px-3 pb-1 text-xs font-semibold text-muted">{g.title}</p>}
                        <ul>
                          {g.links.map((l) => (
                            <li key={l.href}>
                              <Link prefetch={false} href={l.href} onClick={onClose} className={cn(menuItem, "py-2.5 text-base text-fg/85")}>
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex items-center gap-2 rounded-2xl border border-line bg-card p-2">
          <span className="px-2 text-xs text-muted">Language</span>
          <LanguageMenu className="[&>div]:left-0 [&>div]:right-auto" />
          <span className="ml-auto px-2 text-xs text-muted">Currency</span>
          <CurrencyMenu />
        </div>
      </nav>

      <div className="shrink-0 border-t border-line bg-page/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-2 gap-3">
          <Link prefetch={false} href="/contact" onClick={onClose} className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-brand-fg transition-colors hover:bg-primary-hover">
            <Phone className="size-4" aria-hidden="true" /> Contact
          </Link>
          <a
            href={whatsappLink(siteConfig.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#128c4a] font-semibold text-white transition-colors hover:bg-[#0f7a40]"
          >
            <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
          </a>
        </div>
        <p className="mt-3 text-center text-xs text-muted">{brandConfig.contact.email}</p>
      </div>
    </div>
  );
}
