"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { ArrowRight, Sparkles } from "lucide-react";
import type { FaqCategoryMeta } from "@/config/faq";
import BlurText from "@/components/react-bits/BlurText";
import ShinyText from "@/components/react-bits/ShinyText";
import GlassSurface from "@/components/react-bits/GlassSurface";
import StarBorder from "@/components/react-bits/StarBorder";
import { CATEGORY_ICONS } from "@/components/faq/knowledge-shared";
import {
  useMediaQuery,
  useReducedMotionPreference,
  useWebGLSupport,
} from "@/hooks/use-viewport-capability";
import { useTheme } from "@/components/providers/theme-provider";
import { cn } from "@/lib/utils";

const Orb = dynamic(() => import("@/components/react-bits/Orb"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-full w-full rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(103,232,249,0.35),rgba(139,92,246,0.45)_52%,rgba(99,102,241,0.18)_78%,transparent)] blur-md"
    />
  ),
});

interface KnowledgeOrbPanelProps {
  activeCategory: FaqCategoryMeta;
  selectedQuestionLabel: string;
  orbPulseKey: number;
  inView: boolean;
  onBookCall: () => void;
}

export function KnowledgeOrbPanel({
  activeCategory,
  selectedQuestionLabel,
  orbPulseKey,
  inView,
  onBookCall,
}: KnowledgeOrbPanelProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const hasWebGL = useWebGLSupport();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = useReducedMotionPreference();

  const CategoryIcon = CATEGORY_ICONS[activeCategory.id];
  const orbColors = isLight
    ? activeCategory.orbColorsLight
    : activeCategory.orbColors;

  return (
    <div className="flex min-w-0 w-full flex-col lg:sticky lg:top-28">
      {/* On mobile (< lg), Orb stage renders first cleanly above heading */}
      <div className="order-2 mt-2 lg:order-1 lg:mt-0">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-1.5 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#67E8F9]" aria-hidden="true" />
          <span className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#5B21B6] dark:text-[#C4B5FD]">
            THE KNOWLEDGE HUB
          </span>
        </div>

        <div className="mt-5">
          <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#F5F5F7] sm:text-4xl xl:text-[2.75rem]">
            <BlurText
              as="span"
              text="Curiosity Meets"
              animateBy="words"
              direction="bottom"
              trigger="view"
              delay={20}
              stepDuration={0.22}
              blur={4}
              distance={10}
              threshold={0}
              rootMargin="120px"
              className="inline-flex flex-wrap text-[#F5F5F7]"
            />{" "}
            <ShinyText
              text="Clarity."
              color={isLight ? "#5B21B6" : "#DDD6FE"}
              shineColor={isLight ? "#0E7490" : "#67E8F9"}
              speed={3.2}
              shineWidth={46}
              glow={isLight ? 0 : 0.22}
              className="font-display font-bold"
            />
          </h2>
        </div>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Everything you need to know before transforming your business with
          intelligent technology.
        </p>
      </div>

      {/* Floating React Bits Orb Stage */}
      <div className="order-1 mb-6 flex flex-col items-center lg:order-2 lg:mb-0 lg:mt-7 lg:items-start">
        <div
          className={cn(
            "relative flex items-center justify-center rounded-3xl border border-slate-200/80 bg-white/85 p-4 backdrop-blur-md transition-transform duration-300 dark:border-white/[0.08] dark:bg-[#11121B]/55",
            "h-[220px] w-full max-w-[300px] sm:h-[250px] sm:max-w-[340px] lg:h-[290px] lg:max-w-none"
          )}
        >
          {/* Soft radial violet ambient backdrop glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full opacity-55 blur-2xl transition-colors duration-500"
            style={{
              background: `radial-gradient(circle, ${activeCategory.accentHex}38 0%, ${activeCategory.accentSecondaryHex}20 48%, transparent 74%)`,
            }}
          />

          {/* Subtle concentric orbital rings (simplified cleanly on mobile) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <div
              className={cn(
                "h-44 w-44 rounded-full border border-white/[0.08] sm:h-52 sm:w-52 lg:h-56 lg:w-56",
                !reducedMotion && "animate-[spin_34s_linear_infinite]"
              )}
            >
              <span
                className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#67E8F9] shadow-[0_0_10px_#67E8F9]"
              />
            </div>
            <div
              className={cn(
                "hidden sm:block absolute h-64 w-64 rounded-full border border-dashed border-[#8B5CF6]/20 lg:h-[268px] lg:w-[268px]",
                !reducedMotion && "animate-[spin_48s_linear_infinite_reverse]"
              )}
            >
              <span
                className="absolute bottom-3 right-6 h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]"
              />
            </div>
          </div>

          {/* React Bits WebGL2 Orb or static gradient fallback */}
          <div
            role="img"
            aria-label={`Interactive orbital visual reflecting the ${activeCategory.label} category`}
            className="relative z-[1] h-36 w-36 overflow-hidden rounded-full [mask-image:radial-gradient(circle,black_58%,transparent_75%)] sm:h-44 sm:w-44 lg:h-52 lg:w-52"
          >
            {hasWebGL ? (
              <Orb
                colors={orbColors}
                backgroundColor={isLight ? "#FFFFFF" : "#11121B"}
                size={isMobile ? 0.8 : 0.86}
                glow={isLight ? 0.72 : 1.05}
                bleed={isLight ? 0.55 : 0.85}
                wobble={0.85}
                highlight={1.1}
                speed={isMobile ? 0.55 : 0.75}
                hoverIntensity={isMobile ? 0.25 : 0.65}
                followCursor={!isMobile}
                clickPulse={!isMobile}
                pulseTrigger={orbPulseKey}
                paused={!inView || reducedMotion}
                dpr={isMobile ? 1 : undefined}
              />
            ) : (
              <div
                aria-hidden="true"
                className="h-full w-full rounded-full shadow-[0_0_48px_-12px_rgba(139,92,246,0.55)]"
                style={{
                  background: `radial-gradient(circle at 32% 32%, ${orbColors[1]}, ${orbColors[0]} 55%, ${orbColors[2]} 100%)`,
                }}
              />
            )}
          </div>

          {/* Floating GlassSurface category indicator pill */}
          <div className="absolute bottom-3 left-3 right-3 z-[2] flex justify-center">
            <GlassSurface
              width="auto"
              height="auto"
              borderRadius={999}
              theme={theme}
              backgroundOpacity={0.14}
              contentClassName="flex items-center gap-2 px-3.5 py-1.5"
              className="max-w-full border border-white/[0.14]"
            >
              <CategoryIcon
                className="h-3.5 w-3.5 shrink-0 text-[#67E8F9]"
                aria-hidden="true"
              />
              <span className="truncate font-mono-tech text-[11px] font-medium text-[#F5F5F7]">
                {activeCategory.label}
              </span>
              <span className="hidden text-[#A1A1AA] sm:inline">&bull;</span>
              <span className="hidden max-w-[140px] truncate text-[11px] text-[#A1A1AA] sm:inline">
                {selectedQuestionLabel}
              </span>
            </GlassSurface>
          </div>
        </div>

        <p className="mt-3 text-center font-mono-tech text-xs tracking-wide text-[#A1A1AA] lg:text-left">
          Explore answers. Discover possibilities.
        </p>
      </div>

      {/* Left Column Primary Consultation CTA */}
      <div className="order-3 mt-6 hidden lg:block">
        <StarBorder
          as="button"
          type="button"
          onClick={onBookCall}
          theme={theme}
          color="#8B5CF6"
          trailColor={isLight ? "#0891B2" : "#67E8F9"}
          backgroundColor="#6D28D9"
          textColor="#FFFFFF"
          borderColor="rgba(255,255,255,0.16)"
          radius={14}
          duration={4.2}
          className="inline-flex h-11 items-center gap-2 px-5 text-xs font-semibold shadow-[0_0_28px_-8px_rgba(139,92,246,0.7)] cursor-pointer"
        >
          <span>Book a Free Consultation</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </StarBorder>
      </div>
    </div>
  );
}
