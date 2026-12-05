import {
  Target,
  Sliders,
  MessageSquareHeart,
  Layers,
  Eye,
  Repeat,
  ShieldCheck,
  LifeBuoy,
  Mail,
  Calendar,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { DeveloperLanyardBadge } from "@/components/three/DeveloperLanyardBadge";
import AnimatedContent from "@/components/react-bits/AnimatedContent";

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
  const { contactLinks } = siteConfig;

  return (
    <section
      id="about"
      className="border-b border-white/[0.08] bg-[#0A0B12] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Interactive 3D Lanyard Badge (with static fallback on mobile) */}
          <div className="lg:col-span-5">
            <DeveloperLanyardBadge />
          </div>

          {/* Right: Business Positioning & Verified Professional Links */}
          <div className="lg:col-span-7">
            <AnimatedContent distance={28} duration={0.7} threshold={0.1}>
              <Badge variant="indigo">About Yogita Jha</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
                {siteConfig.about.headline}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {siteConfig.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {contactLinks.github.href && (
                  <a
                    href={contactLinks.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#11121B] px-4 py-2.5 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]/60"
                  >
                    <GithubIcon className="h-4 w-4 text-[#67E8F9]" />
                    GitHub
                  </a>
                )}
                {contactLinks.linkedin.href && (
                  <a
                    href={contactLinks.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#11121B] px-4 py-2.5 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]/60"
                  >
                    <LinkedinIcon className="h-4 w-4 text-[#67E8F9]" />
                    LinkedIn
                  </a>
                )}
                {contactLinks.email.href && (
                  <a
                    href={contactLinks.email.href}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#11121B] px-4 py-2.5 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]/60"
                  >
                    <Mail className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
                    Email
                  </a>
                )}
                {contactLinks.booking.href && (
                  <a
                    href={contactLinks.booking.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6]"
                  >
                    <Calendar className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
                    Schedule via Calendly
                  </a>
                )}
              </div>

              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Core Engineering Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {siteConfig.about.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-[#11121B] px-3 py-1.5 font-mono-tech text-xs font-medium text-[#F5F5F7]/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedContent>
          </div>
        </div>

        {/* Why Work With Me */}
        <div className="mt-24">
          <div className="max-w-2xl">
            <Badge variant="cyan">Why Work With Me</Badge>
            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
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
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#67E8F9]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-display text-base font-semibold text-[#F5F5F7]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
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
