import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "onDark";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  // White on #168653 is about 4.6:1 (AA for this text size and weight).
  primary: "bg-green text-white shadow-md hover:bg-green-deep hover:shadow-lg",
  secondary: "bg-green-soft text-green-deep hover:bg-[color-mix(in_srgb,var(--color-green-soft),var(--color-green)_12%)]",
  ghost: "text-ink ring-1 ring-ink/15 hover:ring-ink/40",
  // Sits on night surfaces, so the focus ring must be light.
  onDark: "bg-cream text-green-deep shadow-md hover:bg-white focus-visible:outline-cream",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-small",
  md: "h-12 px-6 text-body", // app buttonHeight 48
  lg: "h-14 px-7 text-body",
};

// block: full width on phones (under 640px), natural width above. At any
// width the label wraps instead of overflowing when the container is too
// narrow; one line keeps the usual height (min-height = the normal size).
const blockSizes: Record<Size, string> = {
  sm: "min-h-10 py-2 px-4 text-small",
  md: "min-h-12 py-2.5 px-6 text-body",
  lg: "min-h-14 py-3 px-7 text-body",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  /** Mark as a "Join waitlist" trigger: JS opens the form, the href stays the fallback. */
  waitlist?: boolean;
  /** Full width on phones; the label wraps rather than overflow (see blockSizes). */
  block?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  waitlist = false,
  block = false,
}: Props) {
  const layout = block
    ? `flex w-full max-w-full text-center whitespace-normal sm:inline-flex sm:w-auto ${blockSizes[size]}`
    : `inline-flex whitespace-nowrap ${sizes[size]}`;
  const classes = `group items-center justify-center gap-2.5 rounded-full font-semibold transition-[background-color,box-shadow,color] duration-300 ${variants[variant]} ${layout} ${className}`;

  // mailto:, absolute URLs and file downloads use a plain anchor.
  if (external || /^(https?:|mailto:)/.test(href)) {
    return (
      <a
        href={href}
        className={classes}
        rel={href.startsWith("http") ? "noopener" : undefined}
        data-waitlist={waitlist ? "" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} data-waitlist={waitlist ? "" : undefined}>
      {children}
    </Link>
  );
}
