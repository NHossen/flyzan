import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { resolveLink } from "@/lib/links";

export function RelatedLinks({ paths, title = "Related pages", tone = "light" }: { paths: string[]; title?: string; tone?: "light" | "dark" }) {
  const items = paths.map(resolveLink).filter((x): x is NonNullable<ReturnType<typeof resolveLink>> => Boolean(x));
  if (!items.length) return null;
  const dark = tone === "dark";
  return (
    <aside aria-labelledby="related-heading">
      <h2 id="related-heading" className={`font-heading text-xl font-semibold ${dark ? "text-fg" : "text-fg"}`}>{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((l) => (
          <li key={l.href}>
            <Link prefetch={false}
              href={l.href}
              className={`group flex h-full items-start justify-between gap-3 rounded-2xl border p-4 transition-colors ${dark ? "border-line bg-card text-fg hover:border-primary" : "border-line bg-card hover:border-primary"}`}
            >
              <span>
                <span className="block font-medium">{l.label}</span>
                {l.description && <span className={`mt-1 line-clamp-2 block text-sm ${dark ? "text-muted" : "text-muted"}`}>{l.description}</span>}
              </span>
              <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-link transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
