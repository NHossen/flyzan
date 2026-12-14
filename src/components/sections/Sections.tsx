import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ButtonLink, ExternalButton } from "@/components/shared/Button";
import { Icon } from "@/components/shared/Icon";
import { whatsappLink } from "@/config/brand";
import { flightPromo, popularDestinationSlugs, travelServices, visaServiceTiles, whyChoose } from "@/config/homepage";
import { siteConfig } from "@/config/site";
import { studyCountries } from "@/data/countries/studyCountries";
import { visaCountries } from "@/data/countries/visaCountries";
import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

/** Shared interactive card: subtle border + soft shadow, lifts and turns Sky Blue on hover. */
const cardLink = "group flex h-full flex-col rounded-3xl border border-line bg-card p-6 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-float";

function SectionShell({ title, sub, href, linkLabel = "View all", tone = "dark", children, id }: { title: string; sub?: string; href?: string; linkLabel?: string; tone?: "dark" | "light"; children: ReactNode; id: string }) {
  /* "dark" / "light" are kept as the section rhythm: page background vs. soft alternate band. Both are theme-aware. */
  return (
    <section aria-labelledby={id} className={cn("py-12 sm:py-16", tone === "dark" ? "bg-page" : "bg-alt", "text-fg")}>
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id={id} className="font-heading text-3xl font-light sm:text-4xl">{title}</h2>
            {sub && <p className="mt-2 max-w-xl text-muted">{sub}</p>}
          </div>
          {href && (
            <Link prefetch={false} href={href} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-link transition-colors hover:text-primary-hover">
              {linkLabel}
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          )}
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export function PopularDestinations() {
  const items = popularDestinationSlugs.map((s) => visaCountries.find((c) => c.slug === s)).filter((c): c is NonNullable<typeof c> => Boolean(c));
  return (
    <SectionShell id="popular-heading" title="Popular destinations" sub="Open a guide to see what to check first and where the official rules live." href="/visa" linkLabel="All visa services">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((c) => (
          <li key={c.slug}>
            <Link prefetch={false} href={`/visa/${c.slug}`} className={cardLink}>
              <span className="grid size-12 place-items-center rounded-2xl bg-fg/10 text-sm font-bold text-link">{c.code}</span>
              <span className="mt-5 font-heading text-lg font-semibold">{c.name}</span>
              <span className="mt-1 text-xs text-muted">{c.region}</span>
              <span className="mt-3 line-clamp-3 text-sm text-muted">{c.summary}</span>
              <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-link">
                Visa guide <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

export function TravelServices() {
  return (
    <SectionShell id="services-heading" tone="light" title="Everything for your journey" sub="One team for visas, flights, study, tours and transfers.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {travelServices.map((s) => (
          <li key={s.href}>
            <Link prefetch={false} href={s.href} className={cn(cardLink, "flex-row gap-4")}>
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand/15 text-link">
                <Icon name={s.icon} className="size-6" />
              </span>
              <span>
                <span className="block font-heading text-lg font-semibold">{s.title}</span>
                <span className="mt-1 block text-sm text-muted">{s.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

export function VisaServices() {
  return (
    <section aria-labelledby="visa-heading" className="bg-page py-12 text-fg sm:py-16">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="visa-heading" className="font-heading text-3xl font-light sm:text-4xl">
              Visa Services <span className="font-semibold text-link">Worldwide</span>
            </h2>
            <p className="mt-2 text-muted">Expert assistance for your journey</p>
          </div>
          <Link prefetch={false} href="/visa" className="border-b border-fg pb-0.5 text-sm font-semibold hover:border-primary hover:text-link">View all</Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visaServiceTiles.map((t) => (
            <li key={t.href}>
              <Link prefetch={false} href={t.href} className={cardLink}>
                <Icon name={t.icon} className="size-8 text-link" />
                <span className="mt-5 font-heading text-lg font-semibold">{t.title}</span>
                <span className="mt-1 text-sm text-muted">{t.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FlightPromo() {
  return (
    <section aria-labelledby="flight-heading" className="bg-alt py-12 sm:py-16">
      <div className="container-x">
        <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#16324f] to-[#0a1424] p-8 text-white shadow-float sm:p-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 id="flight-heading" className="font-heading text-3xl font-semibold sm:text-4xl">{flightPromo.title}</h2>
            <p className="mt-4 max-w-lg text-white/75">{flightPromo.text}</p>
            <ul className="mt-6 space-y-2 text-sm text-white/85">
              {flightPromo.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5"><Icon name="check" className="size-4 text-primary" />{p}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/flights" size="lg">Request a quote</ButtonLink>
              <ExternalButton href={whatsappLink("Hello Flyzan Holidays, I would like a flight quote.")} variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10 hover:text-white">
                <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp
              </ExternalButton>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {[["International", "/flights/international"], ["Domestic", "/flights/domestic"], ["Group booking", "/flights/group-booking"], ["Corporate", "/flights/corporate"]].map(([l, h]) => (
              <li key={h}>
                <Link prefetch={false} href={h} className="flex items-center justify-between rounded-2xl bg-white/10 px-5 py-4 font-medium transition-colors hover:bg-white/20">
                  {l} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function StudyAbroadSection() {
  return (
    <SectionShell id="study-heading" title="Study abroad" sub="Choose a country, then plan the applications and student visa." href="/study-abroad/countries" linkLabel="All countries">
      <ul className="flex gap-4 overflow-x-auto pb-2 scrollbar-none sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4">
        {studyCountries.slice(0, 8).map((c) => (
          <li key={c.slug} className="min-w-[15rem] sm:min-w-0">
            <Link prefetch={false} href={`/study-abroad/${c.slug}`} className={cardLink}>
              <span className="grid size-10 place-items-center rounded-xl bg-fg/10 text-xs font-bold text-link">{c.code}</span>
              <span className="mt-4 font-heading text-lg font-semibold">Study in {c.name}</span>
              <span className="mt-2 line-clamp-3 text-sm text-muted">{c.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

function LinkCards({ items }: { items: { title: string; text: string; href: string }[]; tone?: "dark" | "light" }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((i) => (
        <li key={i.href}>
          <Link prefetch={false} href={i.href} className={cardLink}>
            <span className="font-heading text-lg font-semibold">{i.title}</span>
            <span className="mt-2 text-sm text-muted">{i.text}</span>
            <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-link">Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function TourPackages() {
  return (
    <SectionShell id="tours-heading" tone="light" title="Tour packages" sub="Proposals with written inclusions, no unverified prices." href="/tours">
      <LinkCards tone="light" items={[
        { title: "International tours", text: "Multi-city and multi-country trips planned around you.", href: "/tours/international" },
        { title: "Family holidays", text: "Comfortable pacing for every age.", href: "/tours/family" },
        { title: "Group tours", text: "One coordinator for friends, teams and communities.", href: "/tours/group" },
        { title: "Hajj & Umrah", text: "Guidance through authorised procedures.", href: "/tours/umrah" },
      ]} />
    </SectionShell>
  );
}

export function TravelActivities() {
  return (
    <SectionShell id="activities-heading" title="Travel activities" sub="Experiences and transfers, confirmed in writing before you pay." href="/activities">
      <LinkCards tone="dark" items={[
        { title: "Desert safari", text: "Sunset and adventure outings in the UAE.", href: "/activities/desert-safari" },
        { title: "Helicopter tour", text: "See the city from above.", href: "/activities/helicopter-tour" },
        { title: "Limousine", text: "Chauffeur-driven comfort for occasions and guests.", href: "/activities/limousine" },
        { title: "Airport transfer", text: "Pre-arranged pick-up and drop-off.", href: "/activities/airport-transfer" },
      ]} />
    </SectionShell>
  );
}

export function WhyChoose() {
  return (
    <SectionShell id="why-heading" tone="light" title="Why choose Flyzan" sub={`${siteConfig.tagline}. Clear guidance from people you can reach.`}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {whyChoose.map((w) => (
          <li key={w.title} className="rounded-3xl border border-line bg-card p-6 shadow-soft">
            <span className="grid size-11 place-items-center rounded-2xl bg-primary/15 text-link"><Icon name={w.icon} className="size-6" /></span>
            <h3 className="mt-4 font-heading text-lg font-semibold">{w.title}</h3>
            <p className="mt-2 text-sm text-muted">{w.text}</p>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

export function ConsultationCta() {
  return (
    <section aria-labelledby="cta-heading" className="bg-page py-12 text-fg sm:py-16">
      <div className="container-x">
        <div className="rounded-[2rem] bg-gradient-to-br from-[#1496e0] to-[#0a5c99] p-8 text-white shadow-float sm:p-12">
          <h2 id="cta-heading" className="max-w-2xl text-white font-heading text-3xl font-semibold text-balance sm:text-4xl">Not sure which visa you need? Talk to us first.</h2>
          <p className="mt-4 max-w-xl text-white/90">Book a free consultation and get a clear next step for your visa, flight, study or tour plan.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact#consultation" size="lg" className="bg-white text-[#06223a] shadow-none hover:bg-white/90">Free consultation</ButtonLink>
            <ExternalButton href={whatsappLink(siteConfig.whatsappMessage)} variant="outline" size="lg" className="border-white/60 text-white hover:bg-white/15 hover:text-white">
              <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp us
            </ExternalButton>
          </div>
        </div>
      </div>
    </section>
  );
}
