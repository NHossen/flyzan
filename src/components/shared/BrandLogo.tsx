import Image from "next/image";
import Link from "next/link";
import { brandConfig, type LogoVariant } from "@/config/brand";
import { cn } from "@/lib/utils/cn";

interface Props {
  /** light = for light backgrounds, dark = for dark backgrounds, mark = symbol only. */
  variant?: LogoVariant;
  size?: keyof typeof brandConfig.logoSizes;
  href?: string | null;
  className?: string;
  priority?: boolean;
}

function PlaneMark({ height }: { height: number }) {
  return (
    <svg viewBox="0 0 24 24" height={height} width={height} aria-hidden="true">
      <path d="M2.5 10.2 21.5 2.5 14 21.5l-3.2-7.3z" fill="#FFB300" />
      <path d="m10.8 14.2 10.7-11.7L14 21.5z" fill="#FF8A00" />
    </svg>
  );
}

function Wordmark({ variant, height }: { variant: LogoVariant; height: number }) {
  const tone = variant === "dark" ? "text-fg" : "text-link";
  return (
    <span className="inline-flex items-center gap-2" style={{ height }}>
      <PlaneMark height={Math.round(height * 0.8)} />
      {variant !== "mark" && (
        <span className={cn("font-heading font-semibold leading-none tracking-tight", tone)} style={{ fontSize: Math.round(height * 0.62) }}>
          {brandConfig.shortName}
        </span>
      )}
    </span>
  );
}

/**
 * Reads everything from brandConfig. Aspect ratio is derived from the asset's intrinsic size,
 * so the logo is never stretched. Flip `brandConfig.logos.useTextFallback` to switch asset mode.
 */
export function BrandLogo({ variant = "light", size = "md", href = "/", className, priority }: Props) {
  const height = brandConfig.logoSizes[size];
  const asset = brandConfig.logos[variant];
  const width = Math.round((asset.width / asset.height) * height);

  const content = brandConfig.logos.useTextFallback ? (
    <Wordmark variant={variant} height={height} />
  ) : (
    <Image
      src={asset.svg}
      alt={asset.alt}
      width={width}
      height={height}
      priority={priority}
      unoptimized
      style={{ height, width }}
      className="max-w-none select-none"
    />
  );

  if (href === null) return <span className={cn("inline-flex items-center", className)}>{content}</span>;
  return (
    <Link prefetch={false} href={href} aria-label={`${brandConfig.name} home`} className={cn("inline-flex items-center", className)}>
      {content}
    </Link>
  );
}
