"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type L = [string, string];
const tourist: L = ["Tourist visa guides", "/tourist-visa"];
const student: L = ["Student visa guides", "/visa/student-visa"];
const flights: L = ["Flight booking", "/flights"];
const contact: L = ["Contact our offices", "/contact"];

/** First matching prefix wins. */
const rules: [string, L[]][] = [
  ["/about", [["Dubai office", "/contact/dubai"], ["Dhaka office", "/contact/bangladesh"], tourist, student, flights, ["Tour packages", "/tours"], ["Corporate travel", "/corporate-travel"]]],
  ["/contact", [["About Flyzan", "/about"], tourist, flights, ["Umrah planning", "/tours/umrah"]]],
  ["/tourist-visa", [["All visa services", "/visa"], flights, ["Family tours", "/tours/family"], contact]],
  ["/visa", [tourist, student, ["Work visa", "/visa/work-visa"], ["Business visa", "/visa/business-visa"], contact]],
  ["/study-abroad", [student, ["Scholarships", "/scholarships"], flights, contact]],
  ["/scholarships", [["Study abroad", "/study-abroad"], student, contact]],
  ["/flights", [tourist, ["Tour packages", "/tours"], contact]],
  ["/tours", [tourist, flights, ["Umrah planning", "/tours/umrah"], contact]],
  ["/blog", [tourist, student, flights, ["About Flyzan", "/about"]]],
];

export function RelatedLinks() {
  const path = usePathname();
  const links = path === "/" ? [tourist, student, flights, ["About Flyzan", "/about"] as L] : (rules.find(([p]) => path.startsWith(p))?.[1] ?? [tourist, contact]);
  return (
    <nav aria-label="Related pages" className="container-x py-8">
      <h2 className="font-heading text-lg font-semibold text-fg">Related pages</h2>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {links.filter(([, h]) => h !== path).map(([label, href]) => <li key={href}><Link prefetch={false} href={href} className="text-link hover:underline">{label}</Link></li>)}
      </ul>
    </nav>
  );
}
