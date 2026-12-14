"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/brand";
import { inquirySchema, inquiryServices, type InquiryInput } from "@/lib/validations/inquiry";
import { cn } from "@/lib/utils/cn";

interface Props {
  type?: InquiryInput["type"];
  defaultService?: string;
  title?: string;
  description?: string;
  /** "dark" for dark sections, "light" for white cards. */
  tone?: "dark" | "light";
  id?: string;
}

type Status = { state: "idle" } | { state: "submitting" } | { state: "success"; persisted: boolean } | { state: "error"; message: string };

export function InquiryForm({ type = "consultation", defaultService, title, description, tone = "light", id }: Props) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const isB2B = type === "b2b";
  void tone; // theme now comes from CSS tokens, so both tones render correctly in light and dark mode

  const {
    register,
    handleSubmit,
    setError,
    reset,
    getValues,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      type,
      name: "",
      email: "",
      phone: "",
      service: defaultService ?? (isB2B ? "Partnership" : ""),
      destination: "",
      company: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  const onSubmit = async (values: InquiryInput) => {
    setStatus({ state: "submitting" });
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const json = (await res.json()) as { ok: boolean; error?: string; fieldErrors?: Record<string, string>; persisted?: boolean };
      if (!res.ok || !json.ok) {
        if (json.fieldErrors) {
          for (const [k, msg] of Object.entries(json.fieldErrors)) setError(k as keyof InquiryInput, { message: msg });
        }
        setStatus({ state: "error", message: json.error ?? "Something went wrong. Please try again." });
        return;
      }
      setStatus({ state: "success", persisted: Boolean(json.persisted) });
      window.dispatchEvent(new CustomEvent("flyzan:lead", { detail: { type } }));
    } catch {
      setStatus({ state: "error", message: "Network error. Please check your connection or message us on WhatsApp." });
    }
  };

  const field = cn(
    "w-full rounded-xl border border-line bg-field px-4 py-3 text-sm text-fg placeholder:text-muted/70 transition-colors duration-200 hover:border-primary/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40",
  );
  const label = "mb-1.5 block text-sm font-medium text-fg";
  const err = "mt-1.5 text-xs font-medium text-red-500";
  const errText = "text-red-600 dark:text-red-300";

  if (status.state === "success") {
    const v = getValues();
    const msg = `Hello Flyzan Holidays, I just sent an inquiry about ${v.service}. My name is ${v.name}.`;
    return (
      <div id={id} role="status" className={"rounded-3xl border border-line bg-card p-8 text-center text-fg shadow-soft"}>
        <CheckCircle2 className="mx-auto size-12 text-emerald-500" aria-hidden="true" />
        <h3 className="mt-4 font-heading text-xl font-semibold">Thank you, {v.name.split(" ")[0]}.</h3>
        <p className={"mx-auto mt-2 max-w-md text-sm text-muted"}>
          {status.persisted
            ? "We have received your inquiry and our team will reply by email or WhatsApp."
            : "Your inquiry was validated, but inquiry storage is not connected on this environment yet. For a faster reply, please message us on WhatsApp."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#128c4a] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f7a40]">
            <MessageCircle className="size-4" aria-hidden="true" /> Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              reset();
              setStatus({ state: "idle" });
            }}
            className={"inline-flex h-11 items-center rounded-full border border-line px-6 text-sm font-semibold text-fg transition-colors hover:border-primary hover:text-link"}
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  const submitting = status.state === "submitting";

  return (
    <form
      id={id}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={"rounded-3xl border border-line bg-card p-6 shadow-soft sm:p-8"}
    >
      {title && <h2 className={"font-heading text-2xl font-semibold text-fg"}>{title}</h2>}
      {description && <p className={"mt-1.5 text-sm text-muted"}>{description}</p>}

      <input type="hidden" {...register("type")} />
      {/* Honeypot: hidden from people and assistive tech */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <div className={cn("grid gap-4 sm:grid-cols-2", (title || description) && "mt-6")}>
        <div>
          <label htmlFor={`${type}-name`} className={label}>Full name</label>
          <input id={`${type}-name`} autoComplete="name" aria-invalid={!!errors.name} className={field} {...register("name")} />
          {errors.name && <p className={cn(err, errText)}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor={`${type}-email`} className={label}>Email</label>
          <input id={`${type}-email`} type="email" autoComplete="email" aria-invalid={!!errors.email} className={field} {...register("email")} />
          {errors.email && <p className={cn(err, errText)}>{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor={`${type}-phone`} className={label}>Phone / WhatsApp <span className="font-normal opacity-60">(optional)</span></label>
          <input id={`${type}-phone`} type="tel" autoComplete="tel" placeholder="+880…" aria-invalid={!!errors.phone} className={field} {...register("phone")} />
          {errors.phone && <p className={cn(err, errText)}>{errors.phone.message}</p>}
        </div>
        <div>
          <label htmlFor={`${type}-service`} className={label}>What do you need help with?</label>
          <select id={`${type}-service`} aria-invalid={!!errors.service} className={cn(field, "appearance-none")} {...register("service")}>
            <option value="">Select a service</option>
            {inquiryServices.map((s) => (
              <option key={s} value={s} >{s}</option>
            ))}
          </select>
          {errors.service && <p className={cn(err, errText)}>{errors.service.message}</p>}
        </div>
        {isB2B && (
          <div className="sm:col-span-2">
            <label htmlFor={`${type}-company`} className={label}>Company / agency name</label>
            <input id={`${type}-company`} autoComplete="organization" aria-invalid={!!errors.company} className={field} {...register("company")} />
            {errors.company && <p className={cn(err, errText)}>{errors.company.message}</p>}
          </div>
        )}
        <div className="sm:col-span-2">
          <label htmlFor={`${type}-destination`} className={label}>Destination or country <span className="font-normal opacity-60">(optional)</span></label>
          <input id={`${type}-destination`} className={field} {...register("destination")} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${type}-message`} className={label}>Your message</label>
          <textarea id={`${type}-message`} rows={4} aria-invalid={!!errors.message} className={field} {...register("message")} />
          {errors.message && <p className={cn(err, errText)}>{errors.message.message}</p>}
        </div>
        <div className="sm:col-span-2">
          <label className={"flex items-start gap-3 text-sm text-muted"}>
            <input type="checkbox" className="mt-1 size-4 accent-[#1882ff]" aria-invalid={!!errors.consent} {...register("consent")} />
            <span>I agree that Flyzan Holidays may contact me about this inquiry. See our <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</span>
          </label>
          {errors.consent && <p className={cn(err, errText)}>{errors.consent.message}</p>}
        </div>
      </div>

      {status.state === "error" && (
        <p role="alert" className={"mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:bg-red-500/15 dark:text-red-200"}>
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-8 text-sm font-semibold text-brand-fg shadow-[0_10px_28px_-12px_rgb(24_130_255/0.8)] transition-all duration-200 hover:-translate-y-px hover:bg-primary-hover disabled:opacity-70 sm:w-auto"
      >
        {submitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {submitting ? "Sending…" : isB2B ? "Send partner inquiry" : "Request free consultation"}
      </button>
    </form>
  );
}
