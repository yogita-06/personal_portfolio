"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import {
  getPublicProjects,
  projectCategories,
  type ProjectCategory,
} from "@/config/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectMockup } from "@/components/projects/project-mockup";
import CardSwap, {
  Card as SwapCard,
  type CardSwapHandle,
} from "@/components/react-bits/CardSwap";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-viewport-capability";
import { useTheme } from "@/components/providers/theme-provider";

export function ProjectsSection() {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = React.useState<
    "All" | ProjectCategory
  >("All");
  const [featuredIndex, setFeaturedIndex] = React.useState(0);
  const swapRef = React.useRef<CardSwapHandle>(null);
  const isCompactViewport = useMediaQuery("(max-width: 1023px)");

  const allProjects = React.useMemo(() => getPublicProjects(), []);
  const featuredProjects = React.useMemo(
    () => allProjects.filter((p) => p.featuredInCardSwap),
    [allProjects]
  );

  const galleryProjects = React.useMemo(() => {
    if (selectedCategory === "All") {
      return allProjects;
    }
    return allProjects.filter((p) => p.category === selectedCategory);
  }, [allProjects, selectedCategory]);

  const activeFeatured =
    featuredProjects[featuredIndex] ?? featuredProjects[0];

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#050508] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <AnimatedContent distance={32} duration={0.7} threshold={0.1}>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <Badge variant="indigo">Selected Work</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
                Selected Work — Ideas Turned Into Impact.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                An exhibition of live deployed systems, functional software
                architecture, and interactive workflow demonstrations—clearly
                labeled by project status.
              </p>
            </div>
            <p className="font-mono-tech text-xs text-[#A1A1AA]">
              Click or drag cards &bull; Verified links only
            </p>
          </div>
        </AnimatedContent>

        {/* Featured 3-Project Spatial CardSwap Exhibition */}
        {featuredProjects.length > 0 && activeFeatured && (
          <div className="glass-panel mt-12 rounded-3xl p-6 sm:p-8 lg:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left: Synchronized Featured Project Details */}
              <div className="space-y-5 lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="cyan">Featured Exhibition</Badge>
                    <Badge variant="default">{activeFeatured.status}</Badge>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      aria-label="Previous featured project"
                      onClick={() => {
                        if (isCompactViewport) {
                          setFeaturedIndex((prev) =>
                            prev === 0 ? featuredProjects.length - 1 : prev - 1
                          );
                        } else {
                          swapRef.current?.prev();
                        }
                      }}
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <span className="font-mono-tech text-xs text-[#A1A1AA]">
                      0{featuredIndex + 1} / 0{featuredProjects.length}
                    </span>
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      aria-label="Next featured project"
                      onClick={() => {
                        if (isCompactViewport) {
                          setFeaturedIndex(
                            (prev) => (prev + 1) % featuredProjects.length
                          );
                        } else {
                          swapRef.current?.next();
                        }
                      }}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div>
                  <p className="font-mono-tech text-xs uppercase tracking-wider text-[#67E8F9]">
                    {activeFeatured.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F5F5F7] sm:text-3xl">
                    {activeFeatured.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {activeFeatured.shortDescription}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.08] bg-[#050508]/80 p-3.5">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                      Business Problem
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {activeFeatured.businessProblem}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/[0.06] p-3.5">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-violet-300">
                      Solution
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F5F5F7]/90">
                      {activeFeatured.proposedSolution}
                    </p>
                  </div>
                </div>

                <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {activeFeatured.features.slice(0, 6).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs text-[#F5F5F7]/85"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#67E8F9]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {activeFeatured.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-[#050508] px-2.5 py-1 font-mono-tech text-[11px] text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/projects/${activeFeatured.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6]"
                  >
                    View Case Study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {activeFeatured.liveUrl && activeFeatured.liveUrlVerified && (
                    <a
                      href={activeFeatured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#67E8F9]/40 bg-[#67E8F9]/10 px-4 py-2.5 text-xs font-semibold text-[#67E8F9]"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Right: React Bits CardSwap Spatial Deck (Desktop) or Clean Preview (Tablet/Mobile) */}
              <div className="flex items-center justify-center lg:col-span-6">
                {!isCompactViewport ? (
                  <CardSwap
                    ref={swapRef}
                    width={460}
                    height={340}
                    cardDistance={36}
                    verticalDistance={34}
                    depth={56}
                    skewAmount={5}
                    delay={4800}
                    pauseOnHover
                    theme={theme}
                    onChange={(idx) => setFeaturedIndex(idx)}
                  >
                    {featuredProjects.map((proj) => (
                      <SwapCard key={proj.id}>
                        <div className="flex h-full flex-col justify-between p-4">
                          <div className="flex items-center justify-between gap-2 pb-3">
                            <span className="truncate font-display text-sm font-semibold text-[#F5F5F7]">
                              {proj.title}
                            </span>
                            <span className="shrink-0 rounded-full border border-white/10 bg-[#050508] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#67E8F9]">
                              {proj.status}
                            </span>
                          </div>
                          <div className="overflow-hidden rounded-xl border border-white/[0.08]">
                            <ProjectMockup
                              variant={proj.mockupVariant}
                              title={proj.title}
                            />
                          </div>
                          <p className="mt-3 line-clamp-2 text-xs text-[#A1A1AA]">
                            {proj.shortDescription}
                          </p>
                        </div>
                      </SwapCard>
                    ))}
                  </CardSwap>
                ) : (
                  <div className="w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A0B12]">
                    <ProjectMockup
                      variant={activeFeatured.mockupVariant}
                      title={activeFeatured.title}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Category Filter Buttons & TiltedCard Gallery */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h3 className="font-display text-2xl font-bold text-[#F5F5F7]">
              Complete Project Gallery
            </h3>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {projectCategories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={cn(
                      "rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                      active
                        ? "border-[#8B5CF6] bg-[#6D28D9] text-white shadow-[0_0_20px_-6px_rgba(139,92,246,0.75)]"
                        : "border-white/[0.08] bg-[#11121B]/80 text-[#A1A1AA] hover:border-white/25 hover:text-slate-950 dark:hover:text-white"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {galleryProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
