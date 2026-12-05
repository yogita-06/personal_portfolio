"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import type { PortfolioProject, ProjectStatus } from "@/config/projects";
import { Badge } from "@/components/ui/badge";
import { ProjectMockup } from "@/components/projects/project-mockup";
import TiltedCard from "@/components/react-bits/TiltedCard";
import {
  useMediaQuery,
  useReducedMotionPreference,
} from "@/hooks/use-viewport-capability";

const statusVariantMap: Record<
  ProjectStatus,
  "emerald" | "indigo" | "cyan" | "amber" | "default"
> = {
  "Live Deployed System": "emerald",
  "Functional Demonstration": "indigo",
  "Simulated Demonstration": "cyan",
  "Under Development": "amber",
  "Pending Owner Review": "default",
};

export function ProjectCard({ project }: { project: PortfolioProject }) {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = useReducedMotionPreference();
  const showLiveDemo = Boolean(project.liveUrl && project.liveUrlVerified);
  const showGithub = Boolean(project.githubUrl && project.githubUrlVerified);

  const cardInner = (
    <article className="glass-panel glass-panel-hover flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11121B]">
      <ProjectMockup variant={project.mockupVariant} title={project.title} />

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant={statusVariantMap[project.status]}>
              {project.status}
            </Badge>
            <span className="font-mono-tech text-[11px] font-medium text-[#A1A1AA]">
              {project.category}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-bold text-[#F5F5F7]">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#67E8F9]">
            {project.subtitle}
          </p>

          <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
            <div className="rounded-xl border border-white/[0.06] bg-[#050508]/80 p-3">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                Business Problem
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                {project.businessProblem}
              </p>
            </div>
            <div className="rounded-xl border border-[#8B5CF6]/20 bg-[#8B5CF6]/[0.05] p-3">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                Solution
              </p>
              <p className="mt-1 text-xs text-[#F5F5F7]/85">
                {project.proposedSolution}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Key Features
            </p>
            <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {project.features.slice(0, 6).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-1.5 text-xs text-[#F5F5F7]/85"
                >
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#67E8F9]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-[#050508] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[#A1A1AA]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#6D28D9] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6]"
          >
            View Case Study
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {showLiveDemo && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#67E8F9]/40 bg-[#67E8F9]/10 px-3 py-2.5 text-xs font-semibold text-[#67E8F9] transition-colors hover:bg-[#67E8F9]/20"
            >
              Live Demo
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {showGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source on GitHub`}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#0A0B12] px-3 py-2.5 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]/50"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );

  // Mobile or reduced-motion: accessible static card (no pointer tilt)
  if (isMobile || reducedMotion) {
    return cardInner;
  }

  return (
    <TiltedCard
      rotateAmplitude={6.5}
      scaleOnHover={1.015}
      glare={0.28}
      glareColor="#8B5CF6"
      shadow={0.55}
      parallax={1.2}
      radius="1rem"
      containerWidth="100%"
      containerHeight="100%"
      showTooltip={false}
      intro={false}
      className="h-full"
    >
      {cardInner}
    </TiltedCard>
  );
}
