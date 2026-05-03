import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
  {
    variants: {
      variant: {
        default: "bg-ink-100 text-ink-700",
        brand: "bg-brand-light text-brand-dark",
        accent: "bg-accent-light text-accent-dark",
        success: "bg-success-light text-success-dark",
        warning: "bg-warning-light text-warning",
        danger: "bg-danger-light text-danger",
        outline: "border border-ink-300 text-ink-700",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
