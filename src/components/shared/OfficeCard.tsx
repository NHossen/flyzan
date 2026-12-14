import { brandConfig, whatsappLink } from "@/config/brand";
import type { Office } from "@/config/offices";

export function OfficeDetails({ office }: { office: Office }) {
  const verified = office.status === "verified";
  return (
    <div className="rounded-3xl border border-line bg-card p-6">
      <h2 className="font-heading text-xl font-semibold text-fg">{office.name}</h2>
      {verified && office.addressLines ? (
        <address className="mt-3 text-sm not-italic leading-relaxed text-muted">
          {office.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
        </address>
      ) : (
        <p className="mt-3 rounded-xl border border-dashed border-line p-4 text-sm leading-relaxed text-muted">
          Our {office.country} office address and opening hours will be published here once they are verified. Until then, please reach us by email or WhatsApp.
        </p>
      )}
      <ul className="mt-4 space-y-2 text-sm">
        <li><a className="text-link underline" href={`mailto:${office.email ?? brandConfig.contact.email}`}>{office.email ?? brandConfig.contact.email}</a></li>
        {office.phone && <li><a className="text-link underline" href={`tel:${office.phone}`}>{office.phone}</a></li>}
        <li><a className="text-link underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {brandConfig.contact.whatsappDisplay}</a></li>
      </ul>
    </div>
  );
}
