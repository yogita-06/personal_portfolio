"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  Database,
  BarChart3,
  MessageSquare,
  Workflow,
  CheckCircle2,
  Globe2,
  Cpu,
  Layers,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const orchestratorNodes = [
  {
    id: "inquiries",
    label: "Customer Inquiries",
    sub: "Web, WhatsApp & Voice",
    icon: MessageSquare,
    accent: "text-[#22D3EE]",
    border: "border-[#22D3EE]/35",
    bg: "bg-[#22D3EE]/10",
    detail: "Captures inbound requests 24/7 with zero missed messages.",
  },
  {
    id: "ai-core",
    label: "AI Qualification Engine",
    sub: "Intent, Scope & Routing",
    icon: Bot,
    accent: "text-[#6366F1]",
    border: "border-[#6366F1]/45",
    bg: "bg-[#6366F1]/15",
    detail: "Extracts structured needs, answers FAQs, and qualifies fit.",
  },
  {
    id: "appointments",
    label: "Appointment Booking",
    sub: "Calendar & Confirmations",
    icon: CalendarCheck,
    accent: "text-emerald-400",
    border: "border-emerald-500/35",
    bg: "bg-emerald-500/10",
    detail: "Offers live availability slots and sends instant reminders.",
  },
  {
    id: "crm",
    label: "CRM & Workflows",
    sub: "Pipeline & Follow-Ups",
    icon: Database,
    accent: "text-indigo-300",
    border: "border-indigo-400/35",
    bg: "bg-indigo-500/10",
    detail: "Syncs lead records, stages, and automated follow-up tasks.",
  },
  {
    id: "analytics",
    label: "Business Analytics",
    sub: "Visibility & Reporting",
    icon: BarChart3,
    accent: "text-cyan-300",
    border: "border-cyan-400/35",
    bg: "bg-cyan-500/10",
    detail: "Tracks channel performance, response flows, and pipeline health.",
  },
];

const trustIcons = [Cpu, Layers, Workflow, Globe2];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = React.useState(1);

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % orchestratorNodes.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const activeNode = orchestratorNodes[activeIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#080B12] pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.18)_0%,rgba(34,211,238,0.06)_45%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Value proposition */}
          <div className="lg:col-span-6 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#6366F1]/35 bg-[#6366F1]/10 px-3.5 py-1.5 text-xs font-medium text-indigo-200"
            >
              <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
              <span>
                Yogita Jha &bull; Independent AI &amp; Full-Stack Solutions Partner
              </span>
            </motion.div>

            <motion.h1
              initial={false}
              className="mt-6 font-display text-3xl font-bold leading-[1.1] tracking-tight text-[#F8FAFC] sm:text-5xl xl:text-[3.35rem]"
            >
              {siteConfig.hero.headline}
            </motion.h1>

            <motion.p
              initial={false}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
            >
              {siteConfig.hero.description}
            </motion.p>

            <motion.div
              initial={false}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                href="/#contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-6 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(99,102,241,0.8)] transition-all hover:bg-[#4338CA] hover:shadow-[0_0_32px_-4px_rgba(99,102,241,0.95)]"
              >
                {siteConfig.hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-[#111827]/90 px-6 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50 hover:bg-[#111827]"
              >
                {siteConfig.hero.secondaryCta}
              </Link>
            </motion.div>

            {/* Supporting trust indicators (strictly factual positioning, no fabricated numbers) */}
            <motion.ul
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              aria-label="Core service pillars"
              className="mt-10 grid grid-cols-1 gap-3 border-t border-slate-800/80 pt-7 sm:grid-cols-2"
            >
              {siteConfig.hero.trustIndicators.map((indicator, idx) => {
                const Icon = trustIcons[idx % trustIcons.length];
                return (
                  <li
                    key={indicator}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-300"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-800 bg-[#111827] text-[#22D3EE]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {indicator}
                  </li>
                );
              })}
            </motion.ul>
          </div>

          {/* Right column: Animated Systems Architecture Visual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="lg:col-span-6 xl:col-span-5"
          >
            <div className="glass-panel relative overflow-hidden rounded-2xl p-5 sm:p-6">
              {/* Top window chrome */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="ml-2 text-xs font-medium text-[#94A3B8]">
                    Connected Business Automation Architecture
                  </span>
                </div>
                <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#22D3EE]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22D3EE]" />
                  Architecture Preview
                </span>
              </div>

              {/* Interactive connected pipeline nodes */}
              <div className="mt-5 space-y-2.5">
                {orchestratorNodes.map((node, index) => {
                  const Icon = node.icon;
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`group flex w-full items-center justify-between rounded-xl border p-3 text-left transition-all duration-200 ${
                        isActive
                          ? `${node.border} bg-[#111827] shadow-[0_0_24px_-12px_rgba(99,102,241,0.55)]`
                          : "border-slate-800/80 bg-[#080B12]/70 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${node.border} ${node.bg} ${node.accent}`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#F8FAFC]">
                            {node.label}
                          </p>
                          <p className="text-xs text-[#94A3B8]">{node.sub}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[11px] font-medium ${
                            isActive ? "text-[#22D3EE]" : "text-slate-400"
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <CheckCircle2
                          className={`h-4 w-4 transition-opacity ${
                            isActive
                              ? "text-[#22D3EE] opacity-100"
                              : "text-slate-600 opacity-40"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active node explanation bar */}
              <div className="mt-4 rounded-xl border border-slate-800/90 bg-[#080B12]/90 p-3.5">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-slate-400">
                  <span>Active Workflow Stage</span>
                  <span className="text-[#22D3EE]">{activeNode.label}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {activeNode.detail}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
