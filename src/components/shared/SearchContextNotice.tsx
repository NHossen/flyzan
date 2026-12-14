"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { UserRound } from "lucide-react";
import { getPassportCountry } from "@/data/countries/passportCountries";

interface Props {
  destinationName?: string;
  /** For pages that receive ?destination=slug (e.g. processing time) */
  destinationOptions?: { slug: string; name: string }[];
  mode: "visa" | "processing" | "study";
}

function Inner({ destinationName: fixedName, destinationOptions, mode }: Props) {
  const params = useSearchParams();
  const passport = getPassportCountry(params.get("passport"));
  if (!passport) return null;
  const destinationName = fixedName ?? destinationOptions?.find((d) => d.slug === params.get("destination"))?.name;

  const what =
    mode === "study"
      ? `study in ${destinationName ?? "your chosen country"}`
      : mode === "processing"
        ? `visa processing${destinationName ? ` for ${destinationName}` : ""}`
        : `visa requirements${destinationName ? ` for ${destinationName}` : ""}`;

  return (
    <div role="status" className="flex flex-col gap-3 rounded-2xl border border-primary/30 bg-primary/10 p-4 text-sm text-fg sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-start gap-3">
        <UserRound className="mt-0.5 size-5 shrink-0 text-link" aria-hidden="true" />
        <span>
          You searched as a <strong>{passport.name}</strong> passport holder looking for {what}. Rules depend on nationality and purpose, so confirm the details with the official source below, or ask our team to check your case.
        </span>
      </p>
      <Link href="/contact#consultation" className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-brand px-5 font-semibold text-brand-fg transition-colors hover:bg-primary-hover">
        Check my case
      </Link>
    </div>
  );
}

/** Reads ?passport= from the URL on the client so the page itself stays fully static. */
export function SearchContextNotice(props: Props) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
