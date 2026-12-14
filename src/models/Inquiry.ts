import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const inquirySchema = new Schema(
  {
    type: { type: String, enum: ["consultation", "b2b", "flight", "general"], required: true, index: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true, default: "" },
    service: { type: String, required: true, trim: true },
    destination: { type: String, trim: true, default: "" },
    company: { type: String, trim: true, default: "" },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ["new", "contacted", "closed"], default: "new", index: true },
    source: { type: String, default: "website" },
  },
  { timestamps: true },
);

export type InquiryDoc = InferSchemaType<typeof inquirySchema>;

export const InquiryModel: Model<InquiryDoc> =
  (mongoose.models.Inquiry as Model<InquiryDoc> | undefined) ?? mongoose.model<InquiryDoc>("Inquiry", inquirySchema);
