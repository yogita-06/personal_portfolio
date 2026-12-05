import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-slate-700/80 bg-slate-900/80 text-[#94A3B8]",
        indigo:
          "border-[#6366F1]/35 bg-[#6366F1]/12 text-indigo-300",
        cyan:
          "border-[#22D3EE]/35 bg-[#22D3EE]/10 text-cyan-300",
        emerald:
          "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
        amber:
          "border-amber-500/35 bg-amber-500/10 text-amber-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
