import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp" | "outline";
type Size = "sm" | "md" | "lg";

const base = "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 ease-out focus-visible:outline-offset-4 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none";
const variants: Record<Variant, string> = {
  primary: "bg-brand text-brand-fg shadow-[0_10px_28px_-12px_rgb(24_130_255/0.8)] hover:-translate-y-px hover:bg-primary-hover hover:shadow-[0_14px_30px_-12px_rgb(24_130_255/0.9)]",
  secondary: "border border-line bg-card text-fg shadow-soft hover:border-primary hover:text-link",
  outline: "border border-fg/25 text-fg hover:border-primary hover:bg-brand/10 hover:text-link",
  ghost: "text-fg/90 hover:bg-fg/10",
  whatsapp: "bg-[#128c4a] text-white hover:bg-[#0f7a40]",
};
const sizes: Record<Size, string> = { sm: "h-9 px-4 text-sm", md: "h-11 px-6 text-sm", lg: "h-14 px-8 text-base" };

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type LinkProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size; children: ReactNode };
export function ButtonLink({ variant, size, className, ...props }: LinkProps) {
  return <Link prefetch={false} {...props} className={buttonClass(variant, size, className)} />;
}

type AnchorProps = ComponentProps<"a"> & { variant?: Variant; size?: Size };
export function ExternalButton({ variant, size, className, ...props }: AnchorProps) {
  return <a target="_blank" rel="noopener noreferrer" {...props} className={buttonClass(variant, size, className)} />;
}
