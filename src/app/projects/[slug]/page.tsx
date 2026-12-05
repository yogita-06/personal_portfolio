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
  Sparkles,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import {
  getProjectBySlug,
  getPublicProjects,
} from "@/config/projects";
import { coreServices } from "@/config/services";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { ProjectMockup } from "@/components/projects/project-mockup";
import { siteConfig } from "@/config/site";
import ScrollReveal from "@/components/react-bits/ScrollReveal";
import AnimatedContent from "@/components/react-bits/AnimatedContent";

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
  const relatedServices = coreServices.slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-[#050508]">
      <Navbar />
      <main id="main-content" className="flex-1 pb-20 pt-28 sm:pt-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold text-[#A1A1AA] transition-colors hover:text-[#67E8F9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Selected Work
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

          <ScrollReveal
            mode="enter"
            effect="rise"
            splitBy="words"
            baseOpacity={0.2}
            baseRotation={0}
            enableBlur={false}
            duration={0.65}
            textClassName="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl"
          >
            {project.title}
          </ScrollReveal>

          <p className="mt-3 text-lg font-medium text-[#67E8F9]">
            {project.subtitle}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A1A1AA]">
            {project.shortDescription}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {showLiveDemo && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5B21B6]"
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
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#11121B] px-5 py-2.5 text-sm font-semibold text-[#F5F5F7] transition-colors hover:border-[#67E8F9]/60"
              >
                <GithubIcon className="h-4 w-4" />
                View Source on GitHub
              </a>
            )}
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#0A0B12] px-5 py-2.5 text-sm font-semibold text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]"
            >
              Request a Similar System
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Device Mockup Frame with AnimatedContent */}
          <AnimatedContent distance={32} duration={0.75} trigger="mount">
            <div className="glass-panel mt-10 overflow-hidden rounded-3xl border border-white/[0.1] p-3 sm:p-4">
              <div className="mb-3 flex items-center justify-between px-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <span className="font-mono-tech text-[11px] text-[#A1A1AA]">
                  {project.slug}.preview
                </span>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                <ProjectMockup
                  variant={project.mockupVariant}
                  title={project.title}
                />
              </div>
            </div>
          </AnimatedContent>

          {/* Problem & Solution */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-[#F5F5F7]">
                Business Problem
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {project.businessProblem}
              </p>
            </section>

            <section className="glass-panel rounded-2xl border-[#8B5CF6]/25 p-6">
              <h2 className="font-display text-lg font-bold text-violet-200">
                Proposed &amp; Implemented Solution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F5F5F7]/90">
                {project.proposedSolution}
              </p>
            </section>
          </div>

          {/* System Workflow */}
          <section className="glass-panel mt-8 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[#67E8F9]">
              <Workflow className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#F5F5F7]">
                System Architecture &amp; Workflow
              </h2>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {project.workflowFlow.map((step, idx) => (
                <div key={step} className="flex items-center gap-2.5">
                  <span className="rounded-xl border border-white/[0.1] bg-[#050508] px-3.5 py-2 text-xs font-semibold text-[#F5F5F7]">
                    <span className="mr-1.5 font-mono-tech text-[#67E8F9]">
                      0{idx + 1}
                    </span>
                    {step}
                  </span>
                  {idx < project.workflowFlow.length - 1 && (
                    <ArrowRight
                      className="h-4 w-4 text-[#A1A1AA]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Features & Integration Details */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-[#F5F5F7]">
                Key Features
              </h2>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#F5F5F7]/85"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#67E8F9]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#F5F5F7]">
                  Integration Details &amp; Stack
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {project.architectureHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  Technology Stack
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-[#050508] px-2.5 py-1 font-mono-tech text-xs font-medium text-[#F5F5F7]/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Related Services & Consultation CTA */}
          <section className="glass-panel mt-10 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono-tech text-xs uppercase tracking-wider text-[#67E8F9]">
                  Related Services
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#F5F5F7]">
                  Want a System Like This for Your Business?
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {relatedServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="rounded-lg border border-white/[0.08] bg-[#050508] px-3 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/60 hover:text-white"
                    >
                      {srv.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/#contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#6D28D9] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5B21B6]"
              >
                <Sparkles className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
                Book a Free Consultation
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
