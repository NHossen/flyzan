import type { ContentSection } from "@/types";

export function ContentSections({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="prose-flyzan">
      {sections.map((s) => (
        <section key={s.id} aria-labelledby={s.id}>
          <h2 id={s.id}>{s.heading}</h2>
          {s.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {s.bullets && (
            <ul>
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

export function TableOfContents({ sections }: { sections: ContentSection[] }) {
  return (
    <nav aria-label="Table of contents" className="rounded-2xl border border-line bg-card p-5">
      <p className="font-heading text-sm font-semibold text-fg">On this page</p>
      <ol className="mt-3 space-y-2 text-sm">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="text-muted underline-offset-4 hover:text-fg hover:underline">{s.heading}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
