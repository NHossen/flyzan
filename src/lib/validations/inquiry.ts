import { z } from "zod";

export const inquiryTypes = ["consultation", "b2b", "flight", "general"] as const;

export const inquiryServices = [
  "Visa",
  "Flights",
  "Study abroad",
  "Scholarships",
  "Tours",
  "Hajj / Umrah",
  "Activities & transfers",
  "Corporate travel",
  "Partnership",
  "Something else",
] as const;

const phoneRegex = /^[+()\-\s\d]{7,20}$/;

export const inquirySchema = z
  .object({
    type: z.enum(inquiryTypes),
    name: z.string().trim().min(2, "Please enter your full name").max(100),
    email: z.string().trim().email("Please enter a valid email address").max(160),
    phone: z.string().trim().regex(phoneRegex, "Enter a valid phone / WhatsApp number").or(z.literal("")),
    service: z.string().trim().min(1, "Please choose a service").max(80),
    destination: z.string().trim().max(120).optional().or(z.literal("")),
    company: z.string().trim().max(160).optional().or(z.literal("")),
    message: z.string().trim().min(10, "Please add a few details (at least 10 characters)").max(2000),
    consent: z.boolean().refine((v) => v === true, { message: "Please confirm so we can contact you" }),
    /** Honeypot: real users never fill this. */
    website: z.string().max(0).optional().or(z.literal("")),
  })
  .superRefine((v, ctx) => {
    if (v.type === "b2b" && !v.company) {
      ctx.addIssue({ code: "custom", path: ["company"], message: "Please enter your company name" });
    }
  });

export type InquiryInput = z.infer<typeof inquirySchema>;
