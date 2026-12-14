import { MessageCircle } from "lucide-react";
import { ButtonLink, ExternalButton } from "@/components/shared/Button";
import { whatsappLink } from "@/config/brand";
import { siteConfig } from "@/config/site";

export function ConsultationBand({ title = "Not sure where to start?", text = "Book a free consultation. Tell us your plan and we will suggest the right next step, with no pressure.", service }: { title?: string; text?: string; service?: string }) {
  const msg = service ? `Hello Flyzan Holidays, I would like help with: ${service}.` : siteConfig.whatsappMessage;
  return (
    <section aria-label="Free consultation" className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-[#e6f4fe] to-card p-8 shadow-soft dark:from-[#143252] dark:to-card sm:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-primary/20 blur-3xl" />
      <h2 className="relative font-heading text-2xl font-semibold text-fg sm:text-3xl">{title}</h2>
      <p className="relative mt-3 max-w-xl text-muted">{text}</p>
      <div className="relative mt-6 flex flex-wrap gap-3">
        <ButtonLink href="/contact#consultation" size="lg">Free consultation</ButtonLink>
        <ExternalButton href={whatsappLink(msg)} variant="whatsapp" size="lg">
          <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp us
        </ExternalButton>
      </div>
    </section>
  );
}
