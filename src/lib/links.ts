import { getCardInfo, getLabel } from "@/data/services/catalog";
import { getStudyCountry } from "@/data/countries/studyCountries";
import { getVisaCountry } from "@/data/countries/visaCountries";
import { getApplicationCountry } from "@/data/visa";
import { getBlogPost } from "@/data/content/blogPosts";
import { getTravelGuide } from "@/data/content/travelGuides";
import { getHubPage } from "@/data/services/catalog";

export interface Crumb {
  name: string;
  href: string;
}

export interface LinkInfo {
  label: string;
  description?: string;
  href: string;
}

/** Resolve a site path to a label + description, including dynamic country / content pages. */
export function resolveLink(path: string): LinkInfo | undefined {
  const base = getCardInfo(path);
  if (base) return base;
  const v = path.match(/^\/visa\/(student|tourist)-visa\/([^/]+)$/);
  if (v) {
    const c = getApplicationCountry(v[2]);
    if (c) return { label: `${c.name} ${v[1]} visa application`, description: v[1] === "student" ? c.study.intro : c.tourist.intro, href: path };
  }
  const m = path.match(/^\/(visa|study-abroad|blog|travel-guides)\/([^/]+)$/);
  if (m) {
    const [, section, slug] = m;
    if (section === "visa") {
      const c = getVisaCountry(slug);
      if (c) return { label: `${c.name} visa`, description: c.summary, href: path };
    }
    if (section === "study-abroad") {
      const c = getStudyCountry(slug);
      if (c) return { label: `Study in ${c.name}`, description: c.summary, href: path };
    }
    if (section === "blog") {
      const p = getBlogPost(slug);
      if (p) return { label: p.title, description: p.excerpt, href: path };
    }
    if (section === "travel-guides") {
      const p = getTravelGuide(slug);
      if (p) return { label: p.title, description: p.excerpt, href: path };
    }
  }
  const label = getLabel(path);
  return label ? { label, href: path } : undefined;
}

/** Breadcrumb trail for any static path (parents are resolved when a page exists for them). */
export function trailFor(path: string, currentName: string): Crumb[] {
  const trail: Crumb[] = [{ name: "Home", href: "/" }];
  const segs = path.split("/").filter(Boolean);
  let acc = "";
  for (let i = 0; i < segs.length - 1; i++) {
    acc += `/${segs[i]}`;
    const label = getLabel(acc) ?? (getHubPage(acc)?.label);
    if (label) trail.push({ name: label, href: acc });
  }
  trail.push({ name: currentName, href: path });
  return trail;
}
