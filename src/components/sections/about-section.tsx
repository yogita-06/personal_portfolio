import {
  Target,
  Sliders,
  MessageSquareHeart,
  Layers,
  Eye,
  Repeat,
  ShieldCheck,
  LifeBuoy,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";

const whyIcons = [
  Target,
  Sliders,
  MessageSquareHeart,
  Layers,
  Eye,
  Repeat,
  ShieldCheck,
  LifeBuoy,
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-800/70 bg-[#080B12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <Badge variant="indigo">About Yogita Jha</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {siteConfig.about.headline}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#94A3B8]">
              {siteConfig.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
              Core Engineering &amp; AI Stack
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
              Production Technologies Behind Every Build
            </h3>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Modern, open, maintainable tools chosen for speed, security, and
              long-term reliability—never fragile hype stacks.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {siteConfig.about.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-lg border border-slate-700/80 bg-[#080B12]/90 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#6366F1]/60 hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Why Work With Me */}
        <div className="mt-20">
          <div className="max-w-2xl">
            <Badge variant="cyan">Why Work With Me</Badge>
            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Agency-Grade Delivery with Direct Senior Engineering Accountability
            </h3>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.whyWorkWithMe.map((item, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              return (
                <div
                  key={item.title}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#6366F1]/35 bg-[#6366F1]/12 text-[#22D3EE]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
