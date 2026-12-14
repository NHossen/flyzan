import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { brandConfig, whatsappLink } from "@/config/brand";
import { footerColumns } from "@/config/navigation";
import { offices } from "@/config/offices";
import { blogPosts } from "@/data/content/blogPosts";
import { travelGuides } from "@/data/content/travelGuides";
import { applicationCountries } from "@/data/visa";
import { kindPath } from "@/lib/visa/content";

function Slot({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-dashed border-fg/15 px-3 py-2.5 text-xs text-muted ${className}`}>{children}</div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-0 border-t border-line bg-page text-fg" aria-label="Site footer">
      <div className="container-x py-14">
        {/* Row 1 */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
          <div>
            <BrandLogo variant="light" size="lg" />
            <p className="mt-4 text-sm font-medium text-link">{brandConfig.tagline}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Visa advisory, flights, study abroad, tours and corporate travel for travellers in Bangladesh, Dubai and worldwide.
            </p>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-heading text-base font-semibold">{col.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link prefetch={false} href={l.href} className="transition-colors hover:text-fg hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
                </div>

        <hr className="my-10 border-line" />

        {/* Visa & article links: every destination guide and article is one click from every page */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {([
            ["Student visa guides", applicationCountries.map((c) => ({ label: c.name, href: kindPath("student", c.slug) }))],
            ["Tourist visa guides", applicationCountries.map((c) => ({ label: c.name, href: kindPath("tourist", c.slug) }))],
            ["Guides & articles", [...blogPosts.slice(0, 4), ...travelGuides.slice(0, 4)].map((a) => ({ label: a.metaTitle, href: `${blogPosts.includes(a) ? "/blog" : "/travel-guides"}/${a.slug}` }))],
          ] as const).map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2 className="font-heading text-base font-semibold">{title}</h2>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
                {links.map((l) => (
                  <li key={l.href}><Link prefetch={false} href={l.href} className="transition-colors hover:text-fg hover:underline">{l.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <hr className="my-10 border-line" />

        {/* Row 2 */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="font-heading text-base font-semibold">Contact Us</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-link" aria-hidden="true" />
                <a href={`mailto:${brandConfig.contact.email}`} className="break-all text-fg/80 hover:text-fg hover:underline">{brandConfig.contact.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-link" aria-hidden="true" />
                <a href={`mailto:${brandConfig.contact.helpEmail}`} className="break-all text-fg/80 hover:text-fg hover:underline">{brandConfig.contact.helpEmail}</a>
              </li>
              <li>
                <a href={`tel:${brandConfig.contact.phone}`} className="text-fg/80 hover:text-fg hover:underline">Call {brandConfig.contact.phoneDisplay}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-link" aria-hidden="true" />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-fg/80 hover:text-fg hover:underline">
                  WhatsApp {brandConfig.contact.whatsappDisplay}
                </a>
              </li>
            </ul>
            {brandConfig.socialLinks.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-3 text-sm">
                {brandConfig.socialLinks.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-fg hover:underline">{s.label}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {offices.map((o) => (
            <div key={o.id}>
              <h2 className="font-heading text-base font-semibold">{o.name}</h2>
              {o.status === "verified" && o.addressLines ? (
                <address className="mt-4 text-sm not-italic leading-relaxed text-muted">
                  {o.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
              ) : (
                <Slot className="mt-4 leading-relaxed">Address will be published here once verified.</Slot>
              )}
              <p className="mt-3 space-y-1 text-sm">
                {o.phone && <a href={`tel:${o.phone}`} className="block text-fg/80 hover:underline">{o.phone}</a>}
                {o.email && <a href={`mailto:${o.email}`} className="block text-fg/80 hover:underline">{o.email}</a>}
              </p>
              <Link prefetch={false} href={o.path} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-fg/85 hover:text-fg">
                <MapPin className="size-4 text-link" aria-hidden="true" /> Office details
              </Link>
            </div>
          ))}

          <div>
            <h2 className="font-heading text-base font-semibold">Need help now?</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">Message us on WhatsApp or book a free consultation. We reply with honest guidance, not sales pressure.</p>
            <Link prefetch={false} href="/contact#consultation" className="mt-4 inline-flex h-10 items-center rounded-full bg-brand px-5 text-sm font-semibold text-brand-fg transition-colors hover:bg-primary-hover">
              Free consultation
            </Link>
          </div>
        </div>

        <hr className="my-10 border-line" />

        <div className="flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright © {year}{" "}
            <Link prefetch={false} href="/" className="text-link hover:underline">{brandConfig.name}</Link>. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li><Link prefetch={false} href="/privacy-policy" className="hover:text-fg hover:underline">Privacy</Link></li>
            <li><Link prefetch={false} href="/terms-and-conditions" className="hover:text-fg hover:underline">Terms</Link></li>
            <li><Link prefetch={false} href="/visa-disclaimer" className="hover:text-fg hover:underline">Visa disclaimer</Link></li>
            <li><Link prefetch={false} href="/site-map" className="hover:text-fg hover:underline">Site map</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
