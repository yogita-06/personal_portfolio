import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service and engagement guidelines for ${siteConfig.legal.businessName}.`,
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#050508]">
      <Navbar />
      <main id="main-content" className="flex-1 pb-20 pt-28 sm:pt-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#94A3B8] hover:text-[#22D3EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </Link>

          <h1 className="mt-6 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-xs text-slate-400">
            Last updated: {siteConfig.legal.lastUpdated} &bull;{" "}
            {siteConfig.legal.businessName}
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#94A3B8]">
            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                1. Informational Portfolio &amp; Estimates
              </h2>
              <p className="mt-2">
                Content on this website—including starting price baselines,
                interactive automation simulations, and functional system
                demonstrations—is provided for informational purposes. Submitting
                an inquiry does not create a binding service contract until a
                written scope and agreement are signed by both parties.
              </p>
            </section>

            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                2. Custom Project Scope &amp; Pricing
              </h2>
              <p className="mt-2">
                Published package rates represent starting baselines in USD.
                Final project pricing, milestones, intellectual property terms,
                and support retainers are confirmed in a dedicated written
                proposal tailored to your requirements.
              </p>
            </section>

            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                3. Third-Party Services &amp; Demonstrations
              </h2>
              <p className="mt-2">
                Interactive workflow simulations displayed on this site use
                representative sample scenarios. Client production systems may
                integrate with third-party APIs or platforms subject to those
                providers&apos; terms and uptime.
              </p>
            </section>

            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                4. Contact &amp; Business Details
              </h2>
              <p className="mt-2">
                Operated by {siteConfig.legal.businessName} (
                {siteConfig.legal.jurisdiction}). Inquiries:{" "}
                <span className="text-slate-200">
                  {siteConfig.legal.contactEmail}
                </span>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
