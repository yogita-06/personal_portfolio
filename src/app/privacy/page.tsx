import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy and inquiry data handling practices for ${siteConfig.legal.businessName}.`,
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-slate-400">
            Last updated: {siteConfig.legal.lastUpdated} &bull;{" "}
            {siteConfig.legal.businessName}
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#94A3B8]">
            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                1. Information Collected
              </h2>
              <p className="mt-2">
                When you submit the consultation or project inquiry form on this
                website, we collect the information you voluntarily provide: your
                full name, business email address, company name, optional website
                URL, country, service interest, estimated budget range, project
                timeline, and project description.
              </p>
            </section>

            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                2. How Information Is Used
              </h2>
              <p className="mt-2">
                Submitted details are used strictly to evaluate your inquiry,
                respond to your consultation request, prepare project proposals,
                and communicate regarding potential software or AI automation
                engagements. Inquiry data is never sold, rented, or shared with
                third-party data brokers.
              </p>
            </section>

            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                3. Storage &amp; Security
              </h2>
              <p className="mt-2">
                When database storage is enabled, inquiries are stored securely
                using Supabase (PostgreSQL) with access restricted via Row-Level
                Security policies and server-side authentication controls.
              </p>
            </section>

            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                4. Data Removal Requests &amp; Contact
              </h2>
              <p className="mt-2">
                You may request access to, correction of, or deletion of your
                submitted inquiry data at any time. Contact reference:{" "}
                <span className="text-slate-200">
                  {siteConfig.legal.contactEmail}
                </span>{" "}
                ({siteConfig.legal.jurisdiction}).
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
