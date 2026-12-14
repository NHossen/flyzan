import { buildSearchIndex } from "@/lib/search-index";

export const dynamic = "force-static";

/** Static JSON used by the header search dialog (fetched on first open, not embedded in every page). */
export function GET() {
  return Response.json(buildSearchIndex(), { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } });
}
