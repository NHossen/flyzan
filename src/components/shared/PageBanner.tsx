import Image from "next/image";
import Link from "next/link";
import { bannerForPath } from "@/config/banners";

/** Topic banner shown at the bottom of a page header. Renders nothing for pages without a mapped banner. */
export function PageBanner({ path }: { path: string }) {
  const b = bannerForPath(path);
  if (!b) return null;
  const img = (
    <Image
      src={b.src}
      alt={b.alt}
      width={1920}
      height={700}
      sizes="(min-width: 1280px) 1100px, 100vw"
      className="h-auto w-full rounded-3xl shadow-float ring-1 ring-line"
    />
  );
  const onContact = path.startsWith("/contact");
  return (
    <div className="mt-10 max-w-5xl">
      {onContact ? img : (
        <Link prefetch={false} href="/contact#consultation" aria-label="Free consultation with Flyzan Holidays" className="block transition-transform duration-300 hover:-translate-y-0.5">
          {img}
        </Link>
      )}
    </div>
  );
}
