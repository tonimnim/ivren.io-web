import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-strong",
  secondary:
    "bg-transparent text-ink border border-white/[0.14] hover:border-white/30 hover:bg-white/[0.04]",
  ghost: "!h-auto !px-0 bg-transparent text-accent hover:text-accent-strong",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  plain = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  /** A file or mailto: a plain anchor in this tab, not client navigation. */
  plain?: boolean;
}) {
  const classes = `inline-flex items-center justify-center gap-2 h-12 rounded-[10px] px-5 text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors duration-150 ease-out ${VARIANT_CLASSES[variant]} ${className}`;

  if (plain) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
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
