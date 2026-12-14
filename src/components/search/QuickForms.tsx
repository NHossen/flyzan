"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/brand";

const box = "min-w-0 rounded-2xl border border-line bg-field px-3 py-1 text-[11px] font-semibold text-link";
const input = "block w-full bg-transparent text-sm font-normal text-fg outline-none";
const button = "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-brand-fg";

/** Flight booking is handled offline: one button opens WhatsApp. */
export function FlightForm() {
  return (
    <div className="flex justify-center py-1">
      <a href={whatsappLink("Hello Flyzan, I want to book a flight.")} target="_blank" rel="noopener noreferrer" className={`${button} w-full sm:w-80`}>
        <MessageCircle className="size-4" aria-hidden="true" />Book your flight on WhatsApp
      </a>
    </div>
  );
}

export function ScholarshipForm() {
  const router = useRouter();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(`/scholarships/${new FormData(e.currentTarget).get("level")}`);
  };
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row">
      <label className={`${box} flex-1`}>Study level
        <select name="level" className={input}>
          <option value="undergraduate">Undergraduate</option>
          <option value="masters">Masters</option>
          <option value="phd">PhD</option>
        </select>
      </label>
      <button type="submit" className={button}>Find scholarships</button>
    </form>
  );
}
