import { Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/shared/Faq";
import { PageHero } from "@/components/shared/PageHero";
import { brandConfig, whatsappLink } from "@/config/brand";
import { offices } from "@/config/offices";
import { buildMetadata } from "@/lib/seo/metadata";
import { webPageSchema } from "@/lib/seo/schema";

const description = "Contact Flyzan Holidays travel agency in Business Bay, Dubai and Dhaka. Call +971 50 707 8334, WhatsApp or email us.";
export const metadata = buildMetadata({ title: "Contact Flyzan Holidays", description, path: "/contact" });

const helpFaqs = [
  { q: "How quickly will you reply?", a: "We aim to reply as soon as we can. WhatsApp is usually the fastest way to reach our team." },
  { q: "Is the consultation really free?", a: "Yes. The first conversation about your plan is free, with no obligation." },
  { q: "Where can I check official visa rules?", a: "Each of our visa guides links to the official government source for that destination." },
  { q: "Do you quote prices on the website?", a: "No. Fares, packages and fees change, so we quote on request." },
];

export default function Page() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]}
        eyebrow="Contact"
        title="Talk to the Flyzan team"
        intro="Message us on WhatsApp, send an email or request a free consultation. Tell us your plan and we will suggest a clear next step."
      />
      <div className="bg-alt">
        <div className="container-x space-y-14 py-14">
          <section aria-labelledby="channels" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <h2 id="channels" className="sr-only">Contact channels</h2>
            {[
              { icon: MessageCircle, title: "WhatsApp", text: brandConfig.contact.whatsappDisplay, href: whatsappLink(), ext: true },
              { icon: MessageCircle, title: "Phone (Dubai)", text: brandConfig.contact.phoneDisplay, href: `tel:${brandConfig.contact.phone}`, ext: false },
              { icon: Mail, title: "Email (general)", text: brandConfig.contact.email, href: `mailto:${brandConfig.contact.email}`, ext: false },
              { icon: Mail, title: "Help and support", text: brandConfig.contact.helpEmail, href: `mailto:${brandConfig.contact.helpEmail}`, ext: false },
              { icon: Mail, title: "Dubai office", text: brandConfig.contact.dubaiEmail, href: `mailto:${brandConfig.contact.dubaiEmail}`, ext: false },
              { icon: Mail, title: "Bangladesh office", text: brandConfig.contact.bangladeshEmail, href: `mailto:${brandConfig.contact.bangladeshEmail}`, ext: false },
            ].map((c) => (
              <div key={c.title} className="rounded-3xl border border-line bg-card p-6">
                <c.icon className="size-6 text-link" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-lg font-semibold text-fg">{c.title}</h3>
                {c.href ? (
                  <a href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-1 block break-all text-sm text-link underline">{c.text}</a>
                ) : (
                  <p className="mt-1 text-sm text-muted">{c.text}</p>
                )}
              </div>
            ))}
          </section>

          <section id="consultation" aria-labelledby="consult-heading" className="scroll-mt-20">
            <h2 id="consult-heading" className="sr-only">Free consultation</h2>
            <InquiryForm type="consultation" title="Request a free consultation" description="Share a few details and our team will reply by email or WhatsApp." />
          </section>

          <section aria-labelledby="offices-heading">
            <h2 id="offices-heading" className="font-heading text-2xl font-semibold text-fg">Our offices</h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {offices.map((o) => (
                <li key={o.id} className="rounded-3xl border border-line bg-card p-6">
                  <h3 className="font-heading text-lg font-semibold text-fg">{o.name}</h3>
                  <address className="mt-2 text-sm not-italic text-muted">{o.addressLines?.join(", ")}{o.phone ? `. Phone: ${o.phone}` : ""}. Email: {o.email}</address>
                  <Link href={o.path} className="mt-3 inline-block text-sm font-semibold text-link underline">View {o.country} office page</Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="help" className="scroll-mt-20">
            <Faq items={helpFaqs} title="Help centre" />
          </section>
        </div>
      </div>
      <JsonLd data={webPageSchema({ name: "Contact Flyzan Holidays", description, path: "/contact", type: "ContactPage" })} />
    </main>
  );
}
