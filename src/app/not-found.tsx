import { ButtonLink } from "@/components/shared/Button";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = { ...buildMetadata({ title: "Page not found", description: "The page you are looking for does not exist.", path: "/", noindex: true }), alternates: undefined };

export default function NotFound() {
  return (
    <main id="main" className="relative overflow-hidden bg-gradient-to-b from-[#e6f4fe] to-page pb-24 pt-20 text-fg dark:from-[#12263f]">
      <div className="container-x">
        <p className="text-sm font-semibold text-link">Error 404</p>
        <h1 className="mt-3 max-w-2xl font-heading text-4xl font-semibold sm:text-5xl">This page took a different flight.</h1>
        <p className="mt-5 max-w-xl text-muted">We could not find what you were looking for. Try one of our main sections or contact the team.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg">Back to home</ButtonLink>
          <ButtonLink href="/visa" variant="outline" size="lg">Visa services</ButtonLink>
          <ButtonLink href="/contact" variant="outline" size="lg">Contact us</ButtonLink>
        </div>
      </div>
    </main>
  );
}
