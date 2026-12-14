import { ChevronDown } from "lucide-react";
import type { Faq as FaqItem } from "@/types";

export function Faq({ items, title = "Frequently asked questions" }: { items: FaqItem[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="font-heading text-2xl font-semibold text-fg">{title}</h2>
      <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-card">
        {items.map((f) => (
          <details key={f.q} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-fg [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="size-5 shrink-0 text-link transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
