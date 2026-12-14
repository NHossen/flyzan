import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { PageBanner } from "@/components/shared/PageBanner";
import type { Crumb } from "@/lib/links";

interface Props {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  intro?: string;
  actions?: ReactNode;
  children?: ReactNode;
}

/** Page header shared by every inner page. Theme-aware: airy sky wash in light mode, deep navy in dark mode. */
export function PageHero({ crumbs, eyebrow, title, intro, actions, children }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-[#e6f4fe] to-page pb-12 pt-10 text-fg dark:from-[#12263f] dark:to-page sm:pt-12">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-primary/20 blur-3xl dark:bg-primary/15" />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="mt-6 text-sm font-semibold text-link">{eyebrow}</p>}
        <h1 className={`${eyebrow ? "mt-2" : "mt-6"} max-w-3xl font-heading text-3xl font-semibold leading-tight text-balance sm:text-4xl lg:text-5xl`}>{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        {children}
        <PageBanner path={crumbs[crumbs.length - 1]?.href ?? ""} />
      </div>
    </section>
  );
}
