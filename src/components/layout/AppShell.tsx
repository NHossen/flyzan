"use client";

import { RelatedLinks } from "@/components/layout/RelatedLinks";

import { useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { RevealOnScroll } from "@/components/effects/RevealOnScroll";
import { FloatingActions } from "@/components/floating/FloatingActions";
import { Header } from "@/components/header/Header";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { AnnouncementBar } from "@/components/header/AnnouncementBar";
import type { NavItem, SidebarItem } from "@/types";

const PlaneCursor = dynamic(() => import("@/components/effects/PlaneCursor").then((m) => m.PlaneCursor), { ssr: false });

interface Props {
  drawerNav: NavItem[];
  sidebarNav: SidebarItem[];
  footer: ReactNode;
  children: ReactNode;
}

/** Client island that owns the sidebar state and exposes it to CSS via data-sidebar. */
export function AppShell({ drawerNav, sidebarNav, footer, children }: Props) {
  // Open on every page load; the visitor can minimise it for the current visit.
  const [mode, setMode] = useState<"collapsed" | "expanded">("expanded");
  const expanded = mode === "expanded";
  const pathname = usePathname();

  return (
    <div className="app-shell" data-sidebar={mode}>
      <a
        href="#main"
        className="sr-only z-[100] rounded-md bg-brand px-4 py-2 font-semibold text-brand-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <Sidebar items={sidebarNav} groups={drawerNav} expanded={expanded} onToggle={() => setMode(expanded ? "collapsed" : "expanded")} />
      <div className="content-wrap min-w-0 pt-[calc(var(--header-h)+var(--notice-h))] transition-[padding] duration-200 ease-out md:pl-[var(--sidebar-width)]">
        <AnnouncementBar />
        <Header drawerNav={drawerNav} />
        {children}
        <RelatedLinks />
        {footer}
      </div>
      <FloatingActions />
      <PlaneCursor />
      <RevealOnScroll routeKey={pathname} />
    </div>
  );
}
