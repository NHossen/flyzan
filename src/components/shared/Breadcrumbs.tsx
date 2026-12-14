import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";
import type { Crumb } from "@/lib/links";
import { cn } from "@/lib/utils/cn";

/** Theme-aware: colours come from tokens, so it reads correctly on light and dark surfaces. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; tone?: "dark" | "light"; className?: string }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((c, i) => {
            const last = i === items.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-fg/90">{c.name}</span>
                ) : (
                  <Link prefetch={false} href={c.href} className="text-muted underline-offset-4 transition-colors hover:text-link hover:underline">{c.name}</Link>
                )}
                {!last && <ChevronRight className="size-3.5 text-muted/70" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(items)} />
    </>
  );
}
