import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "outline" | "outline-light" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-forest-800 text-ivory hover:bg-forest-700 shadow-sm shadow-forest-950/20",
  light: "bg-ivory text-forest-900 hover:bg-sand-100",
  outline: "border border-forest-800/25 text-forest-900 hover:border-forest-800 hover:bg-forest-800/5",
  "outline-light": "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10",
  ghost: "text-forest-800 hover:text-forest-600",
};

export const buttonClasses = (variant: Variant = "primary", className?: string) =>
  cn(
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold tracking-wide",
    "transition-all duration-300 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    className,
  );

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

/** A link styled as a button. Uses next/link for internal routes. */
export function ButtonLink({ href, variant = "primary", children, className, external, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses(variant, className);
  const isInternal = href.startsWith("/") && !external && !rest.download;
  if (isInternal) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
