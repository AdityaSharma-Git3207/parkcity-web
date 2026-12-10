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

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
}: Props) {
  const classes = `group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap transition-[background-color,box-shadow,color] duration-300 ${variants[variant]} ${sizes[size]} ${className}`;

  // mailto:, absolute URLs and file downloads use a plain anchor.
  if (external || /^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} className={classes} rel={href.startsWith("http") ? "noopener" : undefined}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
