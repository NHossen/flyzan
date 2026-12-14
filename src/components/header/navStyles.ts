/**
 * Shared, theme-aware menu-button styles (desktop nav, dropdowns, mobile drawer).
 * Light: Sky Blue active pill with navy text, soft Sky tint on hover.
 * Dark: blue-toned active pill with white text, soft blue tint on hover.
 */
export const navPill = {
  base: "transition-colors duration-200 ease-out",
  idle: "text-fg/80 hover:bg-brand/15 hover:text-link dark:hover:text-white",
  active: "bg-brand text-brand-fg dark:bg-primary/25 dark:text-white dark:ring-1 dark:ring-primary/40",
} as const;

/** Dropdown / mega-menu surface. */
export const menuPanel = "anim-pop rounded-2xl border border-line bg-card text-fg shadow-float";
/** A link row inside a dropdown. */
export const menuItem = "block rounded-lg px-2.5 py-1.5 text-[13px] leading-snug transition-colors duration-150 hover:bg-brand/12 hover:text-link dark:hover:text-white";
