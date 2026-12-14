import { connectDb, isDbConfigured } from "@/lib/db/mongodb";
import type { InquiryInput } from "@/lib/validations/inquiry";
import { InquiryModel } from "@/models/Inquiry";

export interface SaveResult {
  persisted: boolean;
  id?: string;
}

/**
 * Persists an inquiry when MongoDB is configured; otherwise logs it server-side
 * (so nothing crashes in local dev) and reports `persisted: false` honestly.
 */
export async function saveInquiry(input: InquiryInput): Promise<SaveResult> {
  const { consent: _consent, website: _website, ...data } = input;
  void _consent;
  void _website;

  if (!isDbConfigured()) {
    console.info("[inquiry] MONGODB_URI not set: inquiry received but not persisted", {
      type: data.type,
      service: data.service,
    });
    return { persisted: false };
  }

  await connectDb();
  const doc = await InquiryModel.create(data);
  return { persisted: true, id: String(doc._id) };
}
