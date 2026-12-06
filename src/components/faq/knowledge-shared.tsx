import * as React from "react";
import {
  Bot,
  Code2,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { FaqCategoryId } from "@/config/faq";

export const CATEGORY_ICONS: Record<FaqCategoryId, LucideIcon> = {
  all: Sparkles,
  "ai-automation": Bot,
  pricing: CreditCard,
  development: Code2,
  integrations: Workflow,
  "support-security": ShieldCheck,
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function HighlightedText({
  text,
  terms,
}: {
  text: string;
  terms: string[];
}) {
  const cleanTerms = terms
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);

  if (cleanTerms.length === 0) {
    return <>{text}</>;
  }

  const pattern = new RegExp(
    `(${cleanTerms.map(escapeRegExp).join("|")})`,
    "gi"
  );
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, idx) => {
        const isMatch = cleanTerms.some(
          (term) => term.toLowerCase() === part.toLowerCase()
        );
        if (!isMatch) {
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        }
        return (
          <mark
            key={idx}
            className="rounded bg-[#8B5CF6]/18 px-1 py-0.5 font-semibold text-[#5B21B6] dark:bg-[#8B5CF6]/30 dark:text-[#67E8F9]"
          >
            {part}
          </mark>
        );
      })}
    </>
  );
}
