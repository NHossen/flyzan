"use client";

import { locales } from "@/config/i18n";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { PreferenceMenu } from "./PreferenceMenu";

const currencies = [
  { value: "USD", label: "USD", hint: "US dollar" },
  { value: "AED", label: "AED", hint: "UAE dirham" },
  { value: "BDT", label: "BDT", hint: "Bangladeshi taka" },
];

export function LanguageMenu({ className }: { className?: string }) {
  const active = locales.find((l) => l.enabled) ?? locales[0];
  return (
    <PreferenceMenu
      className={className}
      ariaLabel="Language"
      buttonText={active.code.toUpperCase()}
      value={active.code}
      onChange={() => undefined}
      options={locales.map((l) => ({
        value: l.code,
        label: `${l.label} · ${l.nativeLabel}`,
        badge: l.enabled ? undefined : "Ready",
        disabled: !l.enabled,
      }))}
      footnote="Bangla and Arabic are set up and will switch on when translated pages are published."
    />
  );
}

export function CurrencyMenu({ className }: { className?: string }) {
  const [currency, setCurrency] = useLocalStorage<string>("flyzan-currency", "USD");
  return (
    <PreferenceMenu
      className={className}
      ariaLabel="Currency"
      buttonText={currency}
      value={currency}
      onChange={setCurrency}
      options={currencies}
      footnote="Display preference only. Flyzan quotes are provided on request in the currency we agree with you."
    />
  );
}
