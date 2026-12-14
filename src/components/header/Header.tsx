"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Search, UserRound } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import type { NavItem } from "@/types";
// Loaded the first time they are opened, so they are not part of the first page load.
const MobileDrawer = dynamic(() => import("./MobileDrawer").then((m) => m.MobileDrawer), { ssr: false });
const SearchModal = dynamic(() => import("./SearchModal").then((m) => m.SearchModal), { ssr: false });

interface Props {
  /** Full navigation used by the mobile drawer (the sidebar is hidden on phones). */
  drawerNav: NavItem[];
}

/** Slim header: office picker and search, theme, login and consultation. All menus live in the sidebar. */
export function Header({ drawerNav }: Props) {
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch((s) => !s);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className="@container pointer-events-none fixed inset-x-0 top-[var(--notice-h)] z-50 h-[var(--header-h)] bg-transparent text-fg max-md:pointer-events-auto max-md:border-b max-md:border-[#dbe6f2] max-md:bg-white max-md:shadow-[0_6px_18px_-14px_rgb(15_40_80_/_0.35)] max-md:dark:border-[#243750] max-md:dark:bg-[#0a1424] md:left-[var(--sidebar-width)]"
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-4 lg:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <BrandLogo variant="light" size="sm" priority className="pointer-events-auto shrink-0 md:hidden" />
          </div>

          <div className="pointer-events-auto ml-auto flex items-center gap-1.5">
            <div className="flex h-8 items-center rounded-lg bg-secondary px-1 text-white max-md:rounded-full max-md:px-0 max-md:bg-[#e6f4fe] max-md:text-[#1882ff] max-md:hover:bg-[#d3e8fd] max-md:dark:bg-white/10 max-md:dark:text-[#ffd54a] max-md:dark:hover:bg-white/20">
              <button type="button" onClick={() => setSearch(true)} aria-label="Search (Ctrl or Command + K)" className="grid size-8 place-items-center">
                <Search className="size-[17px]" aria-hidden="true" />
              </button>
            </div>

            <ThemeToggle className="size-8 bg-secondary text-white max-md:bg-[#e6f4fe] max-md:text-[#1882ff] max-md:hover:bg-[#d3e8fd] max-md:dark:bg-white/10 max-md:dark:text-[#ffd54a] max-md:dark:hover:bg-white/20" />

            <Link prefetch={false} href="/login" aria-label="Log in" title="Log in" className="grid size-8 place-items-center rounded-full bg-secondary text-white transition-colors hover:bg-primary-strong max-md:bg-[#e6f4fe] max-md:text-[#1882ff] max-md:hover:bg-[#d3e8fd] max-md:dark:bg-white/10 max-md:dark:text-[#ffd54a] max-md:dark:hover:bg-white/20">
              <UserRound className="size-[17px]" aria-hidden="true" />
            </Link>

            <Link prefetch={false}
              href="/contact#consultation"
              className="ml-1 hidden h-7 items-center whitespace-nowrap rounded-full bg-brand px-3.5 text-xs font-semibold text-brand-fg transition-all duration-200 hover:bg-primary-hover hover:shadow-[0_8px_20px_-8px_rgb(24_130_255/0.9)] @min-[520px]:inline-flex"
            >
              Free consultation
            </Link>

            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
              className="ml-0.5 grid size-8 place-items-center rounded-full bg-secondary text-white md:hidden max-md:bg-[#e6f4fe] max-md:text-[#1882ff] max-md:hover:bg-[#d3e8fd] max-md:dark:bg-white/10 max-md:dark:text-[#ffd54a] max-md:dark:hover:bg-white/20"
            >
              <Menu className="size-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawer && <MobileDrawer open={drawer} onClose={() => setDrawer(false)} items={drawerNav} />}
      {search && <SearchModal open={search} onClose={() => setSearch(false)} />}
    </>
  );
}
