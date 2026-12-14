"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/** Edit alerts and promotions here. Shown on phones only. */
const notices = [
  { text: "Free visa consultation: book today", href: "/contact#consultation" },
  { text: "Umrah and family tours: ask for a quote", href: "/tours/umrah" },
  { text: "Call our Dubai office: +971 50 707 8334", href: "tel:+971507078334" },
];

export function AnnouncementBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % notices.length), 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[52] flex h-8 items-center justify-center bg-brand px-3 text-xs font-semibold text-white md:hidden">
      <Link prefetch={false} href={notices[i].href} className="truncate underline-offset-2 hover:underline">{notices[i].text}</Link>
    </div>
  );
}
