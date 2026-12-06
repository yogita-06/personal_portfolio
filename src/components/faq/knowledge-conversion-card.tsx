"use client";

import { ArrowRight, Calendar, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import StarBorder from "@/components/react-bits/StarBorder";
import { useTheme } from "@/components/providers/theme-provider";

interface KnowledgeConversionCardProps {
  onDiscussProject: () => void;
}

export function KnowledgeConversionCard({
  onDiscussProject,
}: KnowledgeConversionCardProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const bookingHref = siteConfig.contactLinks.booking.href;

  return (
    <SpotlightCard
      theme={theme}
      spotlightColor={
        isLight ? "rgba(109, 40, 217, 0.14)" : "rgba(139, 92, 246, 0.22)"
      }
      spotlightSize={300}
      intensity={0.2}
      className="mt-10 rounded-3xl border border-white/[0.1] p-6 sm:p-8 lg:px-10"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
            Still Curious? Let&apos;s Find Your Solution.
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Every business is different. Let&apos;s discuss your goals and
            discover what intelligent automation can do for you.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {bookingHref ? (
            <StarBorder
              as="a"
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              theme={theme}
              color="#8B5CF6"
              trailColor={isLight ? "#0891B2" : "#67E8F9"}
              backgroundColor="#6D28D9"
              textColor="#FFFFFF"
              borderColor="rgba(255,255,255,0.16)"
              radius={14}
              duration={4}
              className="inline-flex h-12 items-center justify-center gap-2 px-6 text-sm font-semibold shadow-[0_0_30px_-8px_rgba(139,92,246,0.75)]"
            >
              <Calendar className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
              <span>Book a Free Consultation</span>
            </StarBorder>
          ) : (
            <StarBorder
              as="button"
              type="button"
              onClick={onDiscussProject}
              theme={theme}
              color="#8B5CF6"
              trailColor={isLight ? "#0891B2" : "#67E8F9"}
              backgroundColor="#6D28D9"
              textColor="#FFFFFF"
              borderColor="rgba(255,255,255,0.16)"
              radius={14}
              duration={4}
              className="inline-flex h-12 items-center justify-center gap-2 px-6 text-sm font-semibold shadow-[0_0_30px_-8px_rgba(139,92,246,0.75)] cursor-pointer"
            >
              <Calendar className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
              <span>Book a Free Consultation</span>
            </StarBorder>
          )}

          <button
            type="button"
            onClick={onDiscussProject}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 text-sm font-semibold text-slate-900 transition-colors hover:border-[#67E8F9]/55 dark:border-white/[0.12] dark:bg-[#0A0B12]/75 dark:text-[#F5F5F7] cursor-pointer"
          >
            <MessageSquare
              className="h-4 w-4 text-[#67E8F9]"
              aria-hidden="true"
            />
            <span>Discuss Your Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </SpotlightCard>
  );
}
