"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Cpu, Globe2, Layers, Workflow } from "lucide-react";
import { siteConfig } from "@/config/site";
import { AI_CORE_NODES } from "@/components/three/AICoreScene";
import SplitText from "@/components/react-bits/SplitText";
import RotatingText from "@/components/react-bits/RotatingText";
import Magnet from "@/components/react-bits/Magnet";
import StarBorder from "@/components/react-bits/StarBorder";
import { useReducedMotionPreference } from "@/hooks/use-viewport-capability";
import { useTheme } from "@/components/providers/theme-provider";

const AICoreScene = dynamic(
  () => import("@/components/three/AICoreScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[300px] w-full items-center justify-center sm:h-[360px] lg:h-[400px]">
        <div className="h-52 w-52 rounded-full border border-[#8B5CF6]/30 bg-gradient-to-br from-[#8B5CF6]/20 to-[#6366F1]/10" />
      </div>
    ),
  }
);

const trustIcons = [Cpu, Layers, Workflow, Globe2];

export function HeroSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const { theme } = useTheme();
  const [activeNodeId, setActiveNodeId] = React.useState<string | null>(
    "ai-agents"
  );
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const reducedMotion = useReducedMotionPreference();

  React.useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(1, rect.height * 0.8))
      );
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const textOpacity = reducedMotion ? 1 : Math.max(0.25, 1 - scrollProgress * 0.75);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[calc(100vh-1rem)] overflow-hidden border-b border-white/[0.08] bg-[#050508] pb-16 pt-28 sm:pb-24 sm:pt-32 lg:flex lg:items-center lg:pb-24 lg:pt-28"
    >
      {/* Subtle spatial grid */}
      <div
        aria-hidden="true"
        className="bg-spatial-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />

      {/* Atmospheric light-ray beams (zero extra WebGL overhead, single hero WebGL renderer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[540px] w-[1100px] -translate-x-1/2 opacity-60 [background:conic-gradient(from_170deg_at_50%_0%,transparent_0deg,rgba(139,92,246,0.22)_18deg,transparent_36deg,rgba(103,232,249,0.12)_52deg,transparent_72deg)] blur-2xl"
      />

      {/* Ambient radial lighting fallback for mobile & all viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/3 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.18)_0%,rgba(99,102,241,0.08)_42%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Editorial Business Typography */}
          <div
            style={{ opacity: textOpacity }}
            className="transition-opacity duration-150 lg:col-span-6 xl:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#11121B]/80 px-4 py-1.5 backdrop-blur-md">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[#67E8F9] shadow-[0_0_10px_#67E8F9]"
                aria-hidden="true"
              />
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.14em] text-[#A1A1AA]">
                {siteConfig.hero.eyebrow}
              </span>
            </div>

            <div className="mt-6">
              <SplitText
                text={siteConfig.hero.headline}
                tag="h1"
                textAlign="left"
                splitType="words"
                effect="rise"
                trigger="load"
                from={{ opacity: 1, y: 12 }}
                to={{ opacity: 1, y: 0 }}
                delay={24}
                duration={0.55}
                threshold={0}
                rootMargin="0px"
                className="hero-display-title font-display font-bold tracking-tight text-[#F5F5F7]"
              />
            </div>

            {/* Supporting Rotating Headline */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-lg font-medium text-[#A1A1AA] sm:text-2xl">
              <span>Built around</span>
              <RotatingText
                texts={siteConfig.hero.rotatingHeadlines}
                effect="slide"
                animatePresenceMode="sync"
                rotationInterval={2800}
                staggerDuration={0.01}
                splitBy="words"
                mainClassName="inline-flex rounded-lg border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 font-display font-semibold text-[#F5F5F7]"
              />
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {siteConfig.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Magnet padding={50} magnetStrength={2.8} maxOffset={12}>
                <StarBorder
                  as="a"
                  href="/#contact"
                  theme={theme}
                  color="#8B5CF6"
                  trailColor={theme === "light" ? "#0891B2" : "#67E8F9"}
                  backgroundColor="#6D28D9"
                  textColor="#FFFFFF"
                  borderColor="rgba(255,255,255,0.16)"
                  radius={12}
                  duration={4}
                  className="inline-flex h-12 items-center justify-center gap-2 px-7 text-sm font-semibold shadow-[0_0_32px_-6px_rgba(139,92,246,0.75)] transition-transform hover:scale-[1.01]"
                >
                  <span>{siteConfig.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </StarBorder>
              </Magnet>

              <Link
                href="/#projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#11121B]/80 px-6 text-sm font-semibold text-[#F5F5F7] backdrop-blur-md transition-colors hover:border-[#67E8F9]/50 hover:bg-[#11121B]"
              >
                {siteConfig.hero.secondaryCta}
              </Link>
            </div>

            {/* Trust Indicators */}
            <ul
              aria-label="Core engineering strengths"
              className="mt-10 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-7 sm:grid-cols-2"
            >
              {siteConfig.hero.trustIndicators.map((indicator, idx) => {
                const Icon = trustIcons[idx % trustIcons.length];
                return (
                  <li
                    key={indicator}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#F5F5F7]/90"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-[#11121B] text-[#67E8F9]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {indicator}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Column: Interactive 3D AI Core + Accessible Node Selector */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Interactive 3D AI Core
                </span>
                <span className="whitespace-nowrap rounded-full border border-[#67E8F9]/30 bg-[#67E8F9]/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#67E8F9]">
                  Hover or Select Node
                </span>
              </div>

              <AICoreScene
                activeNodeId={activeNodeId}
                onSelectNode={setActiveNodeId}
                scrollProgress={scrollProgress}
              />

              {/* Keyboard & Touch Accessible Node Pills */}
              <div
                aria-label="Inspect AI core business modules"
                className="mt-2 flex flex-wrap justify-center gap-1.5 border-t border-white/[0.08] pt-3"
              >
                {AI_CORE_NODES.map((node) => {
                  const selected = activeNodeId === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNodeId(node.id)}
                      aria-pressed={selected}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        selected
                          ? "border-[#67E8F9]/60 bg-[#6D28D9] text-white"
                          : "border-white/[0.08] bg-[#0A0B12] text-[#A1A1AA] hover:border-[#8B5CF6]/50 hover:text-slate-950 dark:hover:text-white"
                      }`}
                    >
                      {node.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
