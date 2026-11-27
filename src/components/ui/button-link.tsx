import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary";
};

const variantClasses = {
  primary:
    "bg-brand-700 text-white shadow-lg shadow-brand-700/20 hover:bg-brand-800 hover:shadow-brand-800/30",
  secondary:
    "border border-white/20 bg-white/5 text-white hover:border-cyan-300/60 hover:bg-white/10",
} as const;

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
