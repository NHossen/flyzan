import Script from "next/script";
import { ConversionTracking } from "./ConversionTracking";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GA_OK = Boolean(GA_ID && /^G-[A-Z0-9]{4,}$/.test(GA_ID));
const GTM_OK = Boolean(GTM_ID && /^GTM-[A-Z0-9]{4,}$/.test(GTM_ID));

/**
 * Renders nothing unless an ID is set in the environment, so no tracking code ships by default.
 * Scripts load with `lazyOnload`, after the page is interactive, to protect LCP and INP.
 * If you use GTM, configure GA4 inside GTM and leave NEXT_PUBLIC_GA_ID empty to avoid double counting.
 */
export function Analytics() {
  if (!GA_OK && !GTM_OK) return null;
  return (
    <>
      {GTM_OK && (
        <Script id="gtm" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';document.head.appendChild(s);`}</Script>
      )}
      {GA_OK && !GTM_OK && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
          <Script id="ga4" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
        </>
      )}
      <ConversionTracking />
    </>
  );
}
