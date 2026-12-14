export interface NavLink {
  label: string;
  href: string;
  description?: string;
  icon?: string;
}

export interface NavGroup {
  title?: string;
  links: NavLink[];
  /** Optional "view all" link shown under the group. */
  viewAll?: NavLink;
}

export interface NavItem {
  label: string;
  href: string;
  /** 1 = always shown in the floating bar (lg+); 2 = moves into "More" below 2xl. */
  tier: 1 | 2;
  groups?: NavGroup[];
}

export interface SidebarItem {
  label: string;
  href: string;
  icon: string;
  /** Highlight only on exact pathname match (Home). */
  exact?: boolean;
  /** Section prefixes that should also highlight this item. */
  alsoActiveFor?: string[];
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface Faq {
  q: string;
  a: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export type ServiceCategory = "visa" | "flight" | "study" | "scholarship" | "template" | "tour" | "activity" | "corporate" | "info";

export interface ServicePage {
  path: string;
  /** Short breadcrumb / card label. */
  label: string;
  category: ServiceCategory;
  /** < 40 chars so "%s | Flyzan Holidays" stays under 60. */
  metaTitle: string;
  /** < 160 chars. */
  metaDescription: string;
  h1: string;
  eyebrow: string;
  intro: string;
  highlights: TitledText[];
  steps?: TitledText[];
  checklist?: { title: string; items: string[] };
  faqs: Faq[];
  /** Paths of related pages (must exist in the catalog / hubs). */
  related: string[];
  notice?: string;
  inquiryService?: string;
}

export interface HubPage {
  path: string;
  label: string;
  category: ServiceCategory;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  intro: string;
  /** Paths of children shown as directory cards. */
  childPaths: string[];
  directoryTitle: string;
  sections?: TitledText[];
  faqs?: Faq[];
  related: string[];
  notice?: string;
}

export interface ContentSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleBase {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  sections: ContentSection[];
  related: string[];
}

export interface SearchItem {
  label: string;
  href: string;
  group: string;
  keywords?: string;
}
