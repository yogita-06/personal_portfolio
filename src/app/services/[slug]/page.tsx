import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import {
  coreServices,
  seoServiceLandings,
  getServiceBySlug,
} from "@/config/services";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  const coreSlugs = coreServices.map((s) => ({ slug: s.slug }));
  const seoSlugs = seoServiceLandings.map((l) => ({ slug: l.slug }));
  return [...coreSlugs, ...seoSlugs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = getServiceBySlug(slug);
  if (!resolved) {
    return { title: "Service Not Found" };
  }

  const title =
    resolved.type === "core"
      ? resolved.service.seoTitle
      : resolved.landing.seoTitle;
  const description =
    resolved.type === "core"
      ? resolved.service.seoDescription
      : resolved.landing.seoDescription;

  return {
    title,
    description,
    keywords: [
      resolved.type === "core"
        ? resolved.service.targetKeyword
        : resolved.landing.targetKeyword,
      "Yogita Jha",
      "AI automation consultant",
      "custom software development",
    ],
    alternates: {
      canonical: `${siteConfig.siteUrl}/services/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.siteUrl}/services/${slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = getServiceBySlug(slug);

  if (!resolved) {
    notFound();
  }

  const isCore = resolved.type === "core";
  const service = resolved.service;
  const title = isCore ? service.title : resolved.landing.title;
  const summary = isCore ? service.description : resolved.landing.heroSummary;

  return (
    <div className="flex min-h-screen flex-col bg-[#050508]">
      <Navbar />
      <main id="main-content" className="flex-1 pb-16 pt-28 sm:pt-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#94A3B8] transition-colors hover:text-[#22D3EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to All Services
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge variant="indigo">Service Overview</Badge>
            <Badge variant="cyan">{service.startingPrice}</Badge>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.75)] transition-colors hover:bg-[#4338CA]"
            >
              <Sparkles className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              Book a Free Strategy Call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#22D3EE]"
            >
              View Related Systems
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <section className="glass-panel rounded-2xl p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                {isCore ? "Core Capabilities" : "Common Business Challenges"}
              </h2>
              <ul className="mt-4 space-y-3">
                {(isCore
                  ? service.capabilities
                  : resolved.landing.challenges
                ).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-panel rounded-2xl p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                {isCore ? "What You Receive" : "Practical Automation Outcomes"}
              </h2>
              <ul className="mt-4 space-y-3">
                {(isCore
                  ? service.deliverables
                  : resolved.landing.outcomes
                ).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="glass-panel mt-8 rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              Business Value &amp; Typical Use Cases
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              {service.benefit}
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {service.useCases.map((uc) => (
                <div
                  key={uc}
                  className="rounded-xl border border-slate-800 bg-[#080B12]/80 p-4 text-xs leading-relaxed text-slate-300"
                >
                  {uc}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
