import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#4F46E5] text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.65)] hover:bg-[#4338CA] hover:shadow-[0_0_28px_-4px_rgba(99,102,241,0.85)] active:scale-[0.99]",
        secondary:
          "border border-slate-300 bg-white text-slate-900 hover:border-[#6D28D9]/60 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#11121B]/90 dark:text-[#F5F5F7] dark:hover:border-[#8B5CF6]/60 dark:hover:bg-[#11121B]",
        outline:
          "border border-slate-300 bg-transparent text-slate-900 hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700/70 dark:text-[#F5F5F7] dark:hover:border-slate-500 dark:hover:bg-slate-800/40",
        ghost:
          "text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 dark:text-[#A1A1AA] dark:hover:bg-slate-800/50 dark:hover:text-[#F5F5F7]",
        cyan:
          "border border-cyan-600/30 bg-cyan-50 text-cyan-800 hover:bg-cyan-100 dark:bg-[#22D3EE]/15 dark:text-[#22D3EE] dark:border-[#22D3EE]/35 dark:hover:bg-[#22D3EE]/25",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        md: "h-10 px-4 py-2",
        lg: "h-12 px-6 text-sm font-semibold",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
