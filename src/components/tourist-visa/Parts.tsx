import Link from "next/link";
import type { TouristVisaInfo } from "@/data/visa/types";
import { isPublished, titleCase, topics } from "@/lib/tourist-visa";

export function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="font-heading text-xl font-semibold text-fg">{title}</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </section>
  );
}

export function Sources({ info }: { info?: TouristVisaInfo }) {
  return (
    <aside className="rounded-2xl bg-alt p-5 text-sm text-muted">
      <p>Visa rules, fees and processing times change. Confirm them with the official authority before you apply or pay.</p>
      {info && <ul className="mt-2 space-y-1">{info.links.map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer" className="text-link underline">{l.label}</a></li>)}</ul>}
      <Link href="/contact#consultation" className="mt-4 inline-flex h-10 items-center rounded-full bg-brand px-5 font-semibold text-white">Free consultation</Link>
    </aside>
  );
}

export function TopicNav({ country, name }: { country: string; name: string }) {
  return (
    <nav aria-label={`${name} tourist visa topics`}>
      <h2 className="font-heading text-xl font-semibold text-fg">{name} tourist visa guides</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {topics.filter((t) => isPublished(country, t)).map((t) => (
          <li key={t}><Link href={`/tourist-visa/${country}/${t}`} className="inline-block rounded-full border border-line px-3 py-1.5 text-sm text-link hover:border-primary">{titleCase(t)}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
