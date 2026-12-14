import { studyCountries } from "@/data/countries/studyCountries";
import { visaCountries } from "@/data/countries/visaCountries";
import { applicationCountries } from "@/data/visa";
import { kindPath } from "@/lib/visa/content";
import type { FooterColumn, NavItem, SidebarItem } from "@/types";

/**
 * Single navigation config. Top bar, mega menus, sidebar rail, mobile drawer and footer all
 * read from these arrays: add / reorder / remove entries here without touching any JSX.
 */

export const fullNav: NavItem[] = [
  {
    label: "Home", href: "/", tier: 1,
  },
  {
    label: "About", href: "/about", tier: 1,
    groups: [{
      links: [
        { label: "About Flyzan", href: "/about", description: "Who we are and how we work" },
        { label: "Contact us", href: "/contact", description: "Email, WhatsApp and offices" },
        { label: "Bangladesh office", href: "/contact/bangladesh" },
        { label: "Dubai office", href: "/contact/dubai" },
      ],
    }],
  },
  {
    label: "Visa", href: "/visa", tier: 1,
    groups: [
      {
        title: "Visa types",
        links: [
          { label: "Tourist visa", href: "/visa/tourist-visa", description: "Holidays and family visits" },
          { label: "Student visa", href: "/visa/student-visa", description: "After your offer letter" },
          { label: "Business visa", href: "/visa/business-visa", description: "Meetings and trade fairs" },
          { label: "Work visa", href: "/visa/work-visa", description: "Employment routes" },
          { label: "Processing time", href: "/visa-processing-time" },
          { label: "Visa appointment", href: "/visa-appointment" },
        ],
      },
      {
        title: "Student visa by country",
        links: applicationCountries.map((c) => ({ label: c.name, href: `/visa/student-visa/${c.slug}` })),
        viewAll: { label: "All student visa guides", href: "/visa/student-visa" },
      },
      {
        title: "Tourist visa by country",
        links: applicationCountries.map((c) => ({ label: c.name, href: kindPath("tourist", c.slug) })),
        viewAll: { label: "All tourist visa guides", href: "/visa/tourist-visa" },
      },
    ],
  },
  {
    label: "Flight", href: "/flights", tier: 1,
    groups: [{
      links: [
        { label: "International flights", href: "/flights/international" },
        { label: "Domestic flights", href: "/flights/domestic" },
        { label: "Group booking", href: "/flights/group-booking" },
        { label: "Corporate flights", href: "/flights/corporate" },
      ],
    }],
  },
  {
    label: "Study Abroad", href: "/study-abroad", tier: 1,
    groups: [
      {
        title: "Explore",
        links: [
          { label: "Study abroad overview", href: "/study-abroad" },
          { label: "All countries", href: "/study-abroad/countries" },
          { label: "Choosing a university", href: "/study-abroad/universities" },
          { label: "Student visa", href: "/visa/student-visa" },
        ],
      },
      {
        title: "Countries",
        links: studyCountries.map((c) => ({ label: c.name, href: `/study-abroad/${c.slug}` })),
      },
    ],
  },
  {
    label: "Scholarships", href: "/scholarships", tier: 2,
    groups: [{
      links: [
        { label: "Undergraduate", href: "/scholarships/undergraduate" },
        { label: "Master's", href: "/scholarships/masters" },
        { label: "PhD", href: "/scholarships/phd" },
      ],
    }],
  },
  {
    label: "Templates", href: "/templates", tier: 2,
    groups: [{
      links: [
        { label: "Visa templates", href: "/templates/visa" },
        { label: "Travel templates", href: "/templates/travel" },
        { label: "Cover letter", href: "/templates/cover-letter" },
        { label: "Invitation letter", href: "/templates/invitation-letter" },
      ],
    }],
  },
  {
    label: "Visa Processing", href: "/visa-processing-time", tier: 2,
    groups: [{
      links: [
        { label: "Processing time", href: "/visa-processing-time" },
        { label: "Visa requirements", href: "/visa-requirements" },
        { label: "Visa appointment", href: "/visa-appointment" },
      ],
    }],
  },
  {
    label: "Tours", href: "/tours", tier: 2,
    groups: [{
      links: [
        { label: "International tours", href: "/tours/international" },
        { label: "Family tours", href: "/tours/family" },
        { label: "Group tours", href: "/tours/group" },
        { label: "Hajj", href: "/tours/hajj" },
        { label: "Umrah", href: "/tours/umrah" },
      ],
    }],
  },
  {
    label: "Activities", href: "/activities", tier: 2,
    groups: [{
      links: [
        { label: "Desert safari", href: "/activities/desert-safari" },
        { label: "Helicopter tour", href: "/activities/helicopter-tour" },
        { label: "Limousine", href: "/activities/limousine" },
        { label: "Airport transfer", href: "/activities/airport-transfer" },
      ],
    }],
  },
];


/**
 * Compact top bar: only the common destinations. The sidebar already carries Home and the full
 * section list, and the mobile drawer / quick search use `fullNav`, so nothing becomes unreachable.
 */
const pick = (label: string) => fullNav.find((i) => i.label === label)!;
export const topNav: NavItem[] = [
  pick("Visa"),
  pick("Study Abroad"),
  pick("Scholarships"),
  pick("Flight"),
  pick("Tours"),
  { label: "Contact", href: "/contact", tier: 1 },
];

export const sidebarNav: SidebarItem[] = [
  { label: "Home", href: "/", icon: "home", exact: true },
  { label: "Visa Services", href: "/visa", icon: "globe", alsoActiveFor: ["/visa-requirements", "/visa-appointment"] },
  { label: "Flight Booking", href: "/flights", icon: "plane" },
  { label: "Study Abroad", href: "/study-abroad", icon: "graduation" },
  { label: "Scholarships", href: "/scholarships", icon: "award" },
  { label: "Visa Processing", href: "/visa-processing-time", icon: "clock" },
  { label: "Travel Templates", href: "/templates", icon: "file" },
  { label: "Tour Packages", href: "/tours", icon: "map" },
  { label: "Activities", href: "/activities", icon: "compass" },
  { label: "Corporate Travel", href: "/corporate-travel", icon: "briefcase", alsoActiveFor: ["/b2b"] },
  { label: "Tourist Visa", href: "/tourist-visa", icon: "file" },
  { label: "About", href: "/about", icon: "help" },
  { label: "Blog", href: "/blog", icon: "file" },
  { label: "Contact", href: "/contact", icon: "message" },
  { label: "Free Consultation", href: "/contact#consultation", icon: "calendar" },
  { label: "Help Centre", href: "/contact#help", icon: "help" },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Visa Requirements", href: "/visa-requirements" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Visa Disclaimer", href: "/visa-disclaimer" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Visa", href: "/visa" },
      { label: "Flights", href: "/flights" },
      { label: "Study Abroad", href: "/study-abroad" },
      { label: "Scholarships", href: "/scholarships" },
      { label: "Tours", href: "/tours" },
      { label: "Activities", href: "/activities" },
      { label: "Corporate Travel", href: "/corporate-travel" },
      { label: "B2B Partners", href: "/b2b" },
    ],
  },
];

/** Flat list of every path in the menus, used to feed the quick-search index. */
export function flattenTopNav() {
  const out: { label: string; href: string; group: string }[] = [];
  for (const item of fullNav) {
    out.push({ label: item.label, href: item.href, group: "Pages" });
    for (const g of item.groups ?? []) {
      for (const l of g.links) out.push({ label: l.label, href: l.href, group: item.label });
    }
  }
  return out;
}
