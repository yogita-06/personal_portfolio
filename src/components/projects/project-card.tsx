import Link from "next/link";
import { ArrowUpRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import type { PortfolioProject, ProjectStatus } from "@/config/projects";
import { Badge } from "@/components/ui/badge";
import { ProjectMockup } from "@/components/projects/project-mockup";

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
  const showLiveDemo = Boolean(project.liveUrl && project.liveUrlVerified);
  const showGithub = Boolean(project.githubUrl && project.githubUrlVerified);

  return (
    <article className="glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl">
      <ProjectMockup variant={project.mockupVariant} title={project.title} />

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant={statusVariantMap[project.status]}>
              {project.status}
            </Badge>
            <span className="text-xs font-medium text-slate-400">
              {project.category}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-bold text-[#F8FAFC]">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#22D3EE]">
            {project.subtitle}
          </p>

          <div className="mt-4 space-y-3 text-sm leading-relaxed">
            <div className="rounded-xl border border-slate-800/80 bg-[#080B12]/70 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Business Problem
              </p>
              <p className="mt-1 text-xs text-[#94A3B8]">
                {project.businessProblem}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-[#080B12]/70 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                Proposed Solution
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {project.proposedSolution}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Key Features
            </p>
            <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {project.features.slice(0, 6).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-1.5 text-xs text-slate-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]"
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
                className="rounded-md border border-slate-800 bg-[#080B12] px-2 py-0.5 text-[11px] font-medium text-[#94A3B8]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#4F46E5] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#4338CA]"
          >
            View Case Study
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {showLiveDemo && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-3 py-2.5 text-xs font-semibold text-[#22D3EE] transition-colors hover:bg-[#22D3EE]/20"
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
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#111827] px-3 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
