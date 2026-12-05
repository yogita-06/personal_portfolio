"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";
import { useIsClient } from "@/hooks/use-viewport-capability";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isClient = useIsClient();
  const isLight = isClient && theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] transition-colors hover:border-[#8B5CF6]/60 cursor-pointer",
        className
      )}
    >
      {isLight ? (
        <Moon className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
      )}
    </button>
  );
}
