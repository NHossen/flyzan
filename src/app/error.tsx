"use client";

import Link from "next/link";
import { useEffect } from "react";
import { brandConfig, whatsappLink } from "@/config/brand";

/** Shown when a page fails while rendering. The header, sidebar and footer stay in place. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[page error]", error);
  }, [error]);

  const btn = "inline-flex h-12 items-center justify-center rounded-full px-7 text-sm font-semibold transition-colors";
  return (
    <main id="main" className="relative overflow-hidden bg-gradient-to-b from-[#e6f4fe] to-page pb-24 pt-20 text-fg dark:from-[#12263f]">
      <meta name="robots" content="noindex" />
      <div className="container-x">
        <p className="text-sm font-semibold text-link">Something went wrong</p>
        <h1 className="mt-3 max-w-2xl font-heading text-4xl font-semibold sm:text-5xl">We hit turbulence on this page.</h1>
        <p className="mt-5 max-w-xl text-muted">
          The page could not load. This is usually temporary. Try again, or go back home. If it keeps happening, message us and we will help directly.
        </p>
        {error.digest && <p className="mt-3 text-xs text-muted">Reference: {error.digest}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className={`${btn} bg-brand text-brand-fg hover:bg-primary-hover`}>Try again</button>
          <Link href="/" className={`${btn} border border-fg/25 hover:border-primary hover:text-link`}>Back to home</Link>
          <a href={whatsappLink("Hello Flyzan Holidays, a page on your website did not load.")} target="_blank" rel="noopener noreferrer" className={`${btn} border border-fg/25 hover:border-primary hover:text-link`}>
            WhatsApp {brandConfig.contact.whatsappDisplay}
          </a>
        </div>
      </div>
    </main>
  );
}
