import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary/10 text-primary",
        cyan: "border-transparent bg-brand-cyan/10 text-brand-cyan",
        green: "border-transparent bg-brand-green/10 text-brand-green",
        amber: "border-transparent bg-amber-500/10 text-amber-600",
        red: "border-transparent bg-destructive/10 text-destructive",
        outline: "border-border text-muted-foreground",
        ink: "border-transparent bg-brand-ink text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
