"use client";

import * as React from "react";
import {
  Braces,
  Cpu,
  Database,
  Container,
  GitBranch,
  Globe,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import LogoLoop, { type LogoItem } from "@/components/react-bits/LogoLoop";
import { useTheme } from "@/components/providers/theme-provider";

interface TechBrand {
  name: string;
  hoverColor: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TECHNOLOGIES: TechBrand[] = [
  { name: "Python", hoverColor: "#3776AB", icon: Terminal },
  { name: "TypeScript", hoverColor: "#3178C6", icon: Braces },
  { name: "React", hoverColor: "#61DAFB", icon: Layers },
  { name: "Next.js", hoverColor: "#FFFFFF", icon: Globe },
  { name: "Node.js", hoverColor: "#5FA04E", icon: Server },
  { name: "FastAPI", hoverColor: "#009688", icon: Zap },
  { name: "LangGraph", hoverColor: "#8B5CF6", icon: Workflow },
  { name: "Supabase", hoverColor: "#3ECF8E", icon: Database },
  { name: "MongoDB", hoverColor: "#47A248", icon: Database },
  { name: "PostgreSQL", hoverColor: "#4169E1", icon: Database },
  { name: "Docker", hoverColor: "#2496ED", icon: Container },
  { name: "GitHub", hoverColor: "#F5F5F7", icon: GitBranch },
  { name: "Gemini", hoverColor: "#67E8F9", icon: Sparkles },
  { name: "Groq", hoverColor: "#F55036", icon: Cpu },
];

export function TechEcosystemSection() {
  const { theme } = useTheme();
  const logoItems: LogoItem[] = React.useMemo(
    () =>
      TECHNOLOGIES.map((tech) => {
        const Icon = tech.icon;
        return {
          title: tech.name,
          ariaLabel: tech.name,
          hoverColor: tech.hoverColor,
          node: (
            <div className="group inline-flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#11121B]/85 px-4 py-2.5 text-[#A1A1AA] transition-all duration-200 hover:border-white/25 hover:text-[#F5F5F7]">
              <Icon
                className="h-4 w-4 shrink-0 transition-colors duration-200 group-hover:text-[color:var(--tech-hover)]"
              />
              <span
                style={{ "--tech-hover": tech.hoverColor } as React.CSSProperties}
                className="font-display text-sm font-semibold tracking-tight transition-colors duration-200 group-hover:text-[color:var(--tech-hover)]"
              >
                {tech.name}
              </span>
            </div>
          ),
        };
      }),
    []
  );

  return (
    <section
      aria-label="Technology Ecosystem"
      className="border-b border-white/[0.08] bg-[#0A0B12] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#67E8F9]">
              Technology Ecosystem
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
              Built with Modern, Scalable Technology.
            </h2>
          </div>
          <p className="text-xs text-[#A1A1AA]">
            Open, production-proven engineering stack &bull; Hover to inspect
          </p>
        </div>

        <div className="mt-8 overflow-hidden">
          <LogoLoop
            logos={logoItems}
            speed={58}
            direction="left"
            gap={18}
            logoHeight={44}
            pauseOnHover
            hoverSpeed={0}
            fadeOut
            fadeOutColor={theme === "light" ? "#F1F5F9" : "#0A0B12"}
            fadeOutWidth={80}
            scaleOnHover
            ariaLabel="Technologies used in projects"
          />
        </div>
      </div>
    </section>
  );
}
