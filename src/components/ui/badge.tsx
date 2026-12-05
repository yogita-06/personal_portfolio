import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-[#A1A1AA]",
        indigo:
          "border-violet-300 bg-violet-100/80 text-violet-800 dark:border-[#8B5CF6]/40 dark:bg-[#8B5CF6]/15 dark:text-violet-200",
        cyan:
          "border-cyan-300 bg-cyan-50 text-cyan-800 dark:border-[#67E8F9]/35 dark:bg-[#67E8F9]/10 dark:text-[#67E8F9]",
        emerald:
          "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/35 dark:bg-emerald-500/10 dark:text-emerald-300",
        amber:
          "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/35 dark:bg-amber-500/10 dark:text-amber-300",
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
