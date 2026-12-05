"use client";

import * as React from "react";
import {
  getPublicProjects,
  projectCategories,
  type ProjectCategory,
} from "@/config/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = React.useState<
    "All" | ProjectCategory
  >("All");

  const allProjects = React.useMemo(() => getPublicProjects(), []);
  const filteredProjects = React.useMemo(() => {
    if (selectedCategory === "All") return allProjects;
    return allProjects.filter((p) => p.category === selectedCategory);
  }, [allProjects, selectedCategory]);

  return (
    <section
      id="projects"
      className="border-b border-slate-800/70 bg-[#080B12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Badge variant="indigo">Portfolio &amp; Live Demonstrations</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Production Systems &amp; Interactive Solution Architecture
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Every project clearly distinguishes live deployed applications,
              functional system builds, and interactive workflow simulations.
              Explore architecture breakdowns and case studies below.
            </p>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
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
                    ? "border-[#6366F1] bg-[#4F46E5] text-white shadow-[0_0_20px_-6px_rgba(99,102,241,0.7)]"
                    : "border-slate-800 bg-[#111827]/70 text-[#94A3B8] hover:border-slate-700 hover:text-white"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
