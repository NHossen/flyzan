import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validations/inquiry";
import { saveInquiry } from "@/services/inquiryService";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }

  // Honeypot filled → pretend success, store nothing.
  if (parsed.data.website) return NextResponse.json({ ok: true, persisted: false });

  try {
    const result = await saveInquiry(parsed.data);
    return NextResponse.json({ ok: true, persisted: result.persisted });
  } catch (err) {
    console.error("[inquiry] failed to save", err);
    return NextResponse.json({ ok: false, error: "We could not save your inquiry right now. Please message us on WhatsApp." }, { status: 500 });
  }
}
