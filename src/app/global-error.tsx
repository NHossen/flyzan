"use client";

/** Last-resort error screen (the root layout itself failed). It cannot use the site's CSS, so styles are inline. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif", background: "#0a1424", color: "#eef4fb", minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}>
        <main style={{ maxWidth: 520, textAlign: "center" }}>
          <meta name="robots" content="noindex" />
          <p style={{ color: "#ffd54a", fontWeight: 600, margin: 0 }}>Flyzan Holidays</p>
          <h1 style={{ fontSize: 32, margin: "12px 0" }}>We hit turbulence.</h1>
          <p style={{ color: "#9db0c7", lineHeight: 1.6 }}>The site could not load. Please try again in a moment, or contact us on WhatsApp +880 1631 312524.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
            <button onClick={reset} style={{ background: "#1882ff", color: "#fff", border: 0, borderRadius: 999, padding: "12px 28px", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>Try again</button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full reload is intended when the layout has failed */}
            <a href="/" style={{ color: "#eef4fb", border: "1px solid #243750", borderRadius: 999, padding: "12px 28px", fontWeight: 600, fontSize: 15, textDecoration: "none" }}>Back to home</a>
          </div>
        </main>
      </body>
    </html>
  );
}
