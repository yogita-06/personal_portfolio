import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Workflow,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import {
  getProjectBySlug,
  getPublicProjects,
} from "@/config/projects";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { ProjectMockup } from "@/components/projects/project-mockup";
import { siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return getPublicProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }
  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
    alternates: {
      canonical: `${siteConfig.siteUrl}/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Yogita Jha`,
      description: project.shortDescription,
      url: `${siteConfig.siteUrl}/projects/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const showLiveDemo = Boolean(project.liveUrl && project.liveUrlVerified);
  const showGithub = Boolean(project.githubUrl && project.githubUrlVerified);

  return (
    <div className="flex min-h-screen flex-col bg-[#080B12]">
      <Navbar />
      <main id="main-content" className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#94A3B8] transition-colors hover:text-[#22D3EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to All Projects
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge variant="indigo">{project.category}</Badge>
            <Badge
              variant={
                project.status === "Live Deployed System"
                  ? "emerald"
                  : project.status === "Simulated Demonstration"
                  ? "cyan"
                  : "default"
              }
            >
              {project.status}
            </Badge>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg font-medium text-[#22D3EE]">
            {project.subtitle}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#94A3B8]">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {showLiveDemo && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA]"
              >
                Open Live Demo
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {showGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#22D3EE]"
              >
                <GithubIcon className="h-4 w-4" />
                View Source on GitHub
              </a>
            )}
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B101B] px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-[#6366F1]"
            >
              Request a Similar System
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Application Mockup Preview */}
          <div className="glass-panel mt-10 overflow-hidden rounded-2xl">
            <ProjectMockup variant={project.mockupVariant} title={project.title} />
          </div>

          {/* Problem & Solution */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                Business Problem
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {project.businessProblem}
              </p>
            </section>

            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-indigo-200">
                Proposed Solution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {project.proposedSolution}
              </p>
            </section>
          </div>

          {/* System Workflow */}
          <section className="glass-panel mt-8 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[#22D3EE]">
              <Workflow className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                End-to-End System Workflow
              </h2>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {project.workflowFlow.map((step, idx) => (
                <div key={step} className="flex items-center gap-2.5">
                  <span className="rounded-lg border border-slate-700/80 bg-[#080B12] px-3.5 py-2 text-xs font-semibold text-slate-200">
                    <span className="mr-1.5 font-mono text-[#22D3EE]">
                      0{idx + 1}
                    </span>
                    {step}
                  </span>
                  {idx < project.workflowFlow.length - 1 && (
                    <ArrowRight
                      className="h-4 w-4 text-slate-500"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Features & Architecture Highlights */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                Core Capabilities &amp; Features
              </h2>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                  Technical Architecture
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {project.architectureHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-[#94A3B8]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6366F1]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-slate-800/80 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Technology Stack
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-700/80 bg-[#080B12] px-2.5 py-1 text-xs font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
