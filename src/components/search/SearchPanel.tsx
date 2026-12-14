"use client";

import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowDownUp, ArrowLeftRight, BookOpen, Clock, Globe, GraduationCap, Plane } from "lucide-react";
import { z } from "zod";
import { cn } from "@/lib/utils/cn";
import { FlightForm, ScholarshipForm } from "./QuickForms";
import { CountryCombobox, type CountryOption } from "./CountryCombobox";

export type SearchTab = "visa" | "flight" | "study" | "scholarship" | "processing";

const schema = z
  .object({
    tab: z.enum(["visa", "flight", "study", "scholarship", "processing"]),
    passport: z.string().min(1, "Select your passport country"),
    destination: z.string().min(1, "Select a destination"),
  })
  .refine((v) => v.passport !== v.destination, { path: ["destination"], message: "Choose a destination different from your passport country" });

type Values = z.infer<typeof schema>;

const tabs: { id: SearchTab; label: string; title: string; sub: string; cta: string }[] = [
  { id: "visa", label: "Check Visa", title: "Check your visa requirements before you fly", sub: "Pick your passport and destination.", cta: "Check visa now" },
  { id: "flight", label: "Flight Booking", title: "Book a flight", sub: "Send your trip on WhatsApp.", cta: "Book on WhatsApp" },
  { id: "study", label: "Student Visa", title: "Find your student visa guide", sub: "Choose a study destination.", cta: "View student visa" },
  { id: "scholarship", label: "Scholarships", title: "Find scholarships", sub: "Choose your study level.", cta: "Find scholarships" },
  { id: "processing", label: "Visa Processing", title: "Plan your visa timeline", sub: "See what affects processing time.", cta: "Check processing" },
];

const tabIcons = { visa: Globe, flight: Plane, study: GraduationCap, scholarship: BookOpen, processing: Clock };

interface Props {
  passports: CountryOption[];
  visaDestinations: CountryOption[];
  studyDestinations: CountryOption[];
}

export function SearchPanel({ passports, visaDestinations, studyDestinations }: Props) {
  const router = useRouter();
  const { control, handleSubmit, setValue, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { tab: "visa", passport: "bangladesh", destination: "" },
  });

  const tab = useWatch({ control, name: "tab" });
  const passport = useWatch({ control, name: "passport" });
  const destination = useWatch({ control, name: "destination" });
  const destinations = tab === "study" ? studyDestinations : visaDestinations;
  const current = tabs.find((t) => t.id === tab) ?? tabs[0];

  const swapTarget = useMemo(() => passports.find((p) => p.slug === destination), [passports, destination]);
  const destAsPassport = Boolean(swapTarget);
  const passportAsDest = destinations.some((d) => d.slug === passport);
  const canSwap = Boolean(passport) && Boolean(destination) && destAsPassport && passportAsDest;

  const selectTab = (next: SearchTab) => {
    setValue("tab", next);
    const list = next === "study" ? studyDestinations : visaDestinations;
    if (!list.some((d) => d.slug === destination)) setValue("destination", "");
  };

  const swap = () => {
    if (!canSwap) return;
    setValue("passport", destination, { shouldValidate: true });
    setValue("destination", passport, { shouldValidate: true });
  };

  const onSubmit = (v: Values) => {
    const p = encodeURIComponent(v.passport);
    const d = encodeURIComponent(v.destination);
    if (v.tab === "visa") router.push(`/visa/${d}?passport=${p}`);
    else if (v.tab === "study") router.push(`/visa/student-visa/${d}?passport=${p}`);
    else router.push(`/visa-processing-time?passport=${p}&destination=${d}`);
  };

  return (
    <section aria-label="Search visas, processing and study options" className="relative z-30">
      <div role="tablist" aria-label="Search type" className="relative z-10 mx-auto grid w-[calc(100%-0.75rem)] grid-cols-5 rounded-2xl border border-line bg-card px-1 lg:flex lg:w-fit lg:px-3 shadow-float">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="search-panel"
            onClick={() => selectTab(t.id)}
            className={cn("group flex min-w-0 lg:min-w-[7.5rem] flex-col items-center gap-1 border-b-[3px] px-1 pb-1.5 pt-2.5 text-center text-[10px] leading-tight font-semibold sm:text-xs lg:px-3 lg:whitespace-nowrap transition-colors", tab === t.id ? "border-primary text-link" : "border-transparent text-muted hover:text-link")}
          >
            {(() => {
              const TabIcon = tabIcons[t.id];
              return <TabIcon className={cn("size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110", tab === t.id && "tab-icon-pop")} aria-hidden="true" />;
            })()}
            {t.label}
          </button>
        ))}
      </div>

      <div id="search-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="-mt-3.5 rounded-[1.75rem] border border-line bg-card px-4 pb-3 pt-6 shadow-float sm:px-8">
        {tab === "flight" ? (
          <FlightForm />
        ) : tab === "scholarship" ? (
          <ScholarshipForm />
        ) : (
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
              >
        <h2 className="sr-only">{current.title}</h2>
        <p className="sr-only">{current.sub}</p>

        <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-start">
          <Controller
            control={control}
            name="passport"
            render={({ field }) => (
              <CountryCombobox label="Your passport" placeholder="Select passport" value={field.value} options={passports} onChange={field.onChange} error={errors.passport?.message} />
            )}
          />
          <button
            type="button"
            onClick={swap}
            disabled={!canSwap}
            aria-label="Swap passport and destination"
            title={canSwap ? "Swap" : "Swap is available when both countries can be used in either field"}
            className="mx-auto grid size-8 shrink-0 place-items-center self-center rounded-full border border-line bg-field text-fg transition-all duration-300 hover:border-primary enabled:hover:rotate-180 enabled:hover:text-link disabled:opacity-40 lg:mt-2.5 lg:self-start"
          >
            <ArrowDownUp className="size-4 lg:hidden" aria-hidden="true" />
            <ArrowLeftRight className="hidden size-4 lg:block" aria-hidden="true" />
          </button>
          <Controller
            control={control}
            name="destination"
            render={({ field }) => (
              <CountryCombobox label="Destination" placeholder="Select destination" value={field.value} options={destinations} onChange={field.onChange} error={errors.destination?.message} />
            )}
          />
        <button
          type="submit"
          className="h-11 shrink-0 lg:self-start rounded-full bg-brand px-7 text-sm font-semibold text-brand-fg transition-colors hover:bg-primary-hover"
        >
          {current.cta}
        </button>
        </div>

      </form>
        )}
      </div>
    </section>
  );
}
