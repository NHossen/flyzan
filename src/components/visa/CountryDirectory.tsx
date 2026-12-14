import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { applicationCountries } from "@/data/visa";
import { kindPath, shortVisaName, type VisaKind } from "@/lib/visa/content";

/** Grid of the 20 destination guides for one visa kind. Used on the hub pages. */
export function CountryDirectory({ kind, title, id }: { kind: VisaKind; title: string; id: string }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="font-heading text-2xl font-semibold text-fg">{title}</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {applicationCountries.map((c) => (
          <li key={c.slug}>
            <Link prefetch={false}
              href={kindPath(kind, c.slug)}
              className="group flex h-full flex-col justify-between gap-3 rounded-2xl border border-line bg-card p-4 transition-colors hover:border-primary"
            >
              <span className="flex items-start justify-between gap-2">
                <span>
                  <span className="block font-heading text-base font-semibold text-fg">{c.name}</span>
                  <span className="mt-0.5 block text-xs text-muted">{c.region}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-link transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="line-clamp-2 text-xs leading-relaxed text-muted">
                {kind === "student" ? shortVisaName(c.study.visaName) : shortVisaName(c.tourist.visaName)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
