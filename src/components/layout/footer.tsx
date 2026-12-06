import Link from "next/link";
import { Mail, Phone, MessageCircle, ShieldCheck, ArrowUpRight, Calendar } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { siteConfig } from "@/config/site";
import { coreServices, seoServiceLandings } from "@/config/services";

export function Footer() {
  const { contactLinks } = siteConfig;

  return (
    <footer className="border-t border-white/[0.08] bg-[#050508]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#6D28D9]/40 bg-[#6D28D9] text-sm font-bold text-white dark:border-[#6366F1]/40 dark:bg-gradient-to-br dark:from-[#6366F1]/25 dark:to-[#22D3EE]/15">
                YJ
              </span>
              <div>
                <p className="font-display text-base font-semibold text-[#F8FAFC]">
                  {siteConfig.name}
                </p>
                <p className="text-xs text-[#94A3B8]">
                  AI Engineer &amp; Automation Specialist
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#94A3B8]">
              Independent AI automation and full-stack software partner serving
              businesses across the USA, UK, Canada, UAE, and globally.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {contactLinks.github.href && (
                <a
                  href={contactLinks.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#6366F1]/60 hover:text-[#6D28D9] dark:hover:text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
              )}
              {contactLinks.linkedin.href && (
                <a
                  href={contactLinks.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#6366F1]/60 hover:text-[#6D28D9] dark:hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              )}
              {contactLinks.email.href && (
                <a
                  href={contactLinks.email.href}
                  aria-label="Send email"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#6366F1]/60 hover:text-[#6D28D9] dark:hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
              {contactLinks.phone.href && (
                <a
                  href={contactLinks.phone.href}
                  aria-label="Call phone number"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#6366F1]/60 hover:text-[#6D28D9] dark:hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                </a>
              )}
              {contactLinks.whatsapp.href && (
                <a
                  href={contactLinks.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp contact"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#6366F1]/60 hover:text-[#6D28D9] dark:hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#faq"
                  className="text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {coreServices.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[#94A3B8] transition-colors hover:text-[#22D3EE]"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              {seoServiceLandings.map((landing) => (
                <li key={landing.slug}>
                  <Link
                    href={`/services/${landing.slug}`}
                    className="text-[#94A3B8] transition-colors hover:text-[#22D3EE]"
                  >
                    Home Service AI Solutions
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
              Start a Project
            </h3>
            <p className="text-sm text-[#94A3B8]">
              Ready to automate manual workflows or launch a high-converting
              platform?
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#6366F1]/40 bg-[#6366F1]/15 px-4 py-2.5 text-sm font-medium text-indigo-200 transition-colors hover:bg-[#6366F1]/25"
              >
                Book a Free Strategy Call
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {contactLinks.booking.href && (
                <a
                  href={contactLinks.booking.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-4 py-2.5 text-sm font-medium text-[#22D3EE] transition-colors hover:bg-[#22D3EE]/20"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Schedule on Calendly
                </a>
              )}
            </div>
            <div className="pt-2 text-xs text-slate-400">
              <div className="flex flex-wrap gap-4">
                <Link href="/privacy" className="hover:text-[#94A3B8]">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-[#94A3B8]">
                  Terms of Service
                </Link>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1 hover:text-[#94A3B8]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Admin
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {siteConfig.legal.businessName}. All
            rights reserved.
          </p>
          <p>
            Serving USA, UK, Canada, UAE &amp; International Clients &bull; Built
            with Next.js &amp; TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
