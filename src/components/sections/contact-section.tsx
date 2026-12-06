"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Mail,
  Phone,
  MessageCircle,
  Calendar,
  Globe2,
  ShieldCheck,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import {
  leadFormSchema,
  type LeadFormValues,
  BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
  SERVICE_OPTIONS,
} from "@/lib/lead-schema";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { Input, Select, Textarea } from "@/components/ui/input";
import Magnet from "@/components/react-bits/Magnet";
import StarBorder from "@/components/react-bits/StarBorder";
import {
  useMediaQuery,
  useReducedMotionPreference,
} from "@/hooks/use-viewport-capability";
import { useTheme } from "@/components/providers/theme-provider";

const Aurora = dynamic(
  () => import("@/components/react-bits/Aurora"),
  { ssr: false }
);

function buildWhatsAppShareUrl(
  baseHref: string | null,
  values: LeadFormValues
): string | null {
  if (!baseHref) return null;
  const text = [
    "Hi Yogita, I just submitted a consultation request:",
    `Name: ${values.fullName}`,
    `Email: ${values.businessEmail}`,
    `Company: ${values.companyName}`,
    `Country: ${values.country}`,
    values.websiteUrl ? `Website: ${values.websiteUrl}` : null,
    `Service: ${values.interestedService}`,
    `Budget: ${values.estimatedBudget}`,
    `Timeline: ${values.projectTimeline}`,
    `Project: ${values.projectDescription}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const url = new URL(baseHref);
    url.searchParams.set("text", text);
    return url.toString();
  } catch {
    return null;
  }
}

interface ContactSectionProps {
  preselectedService?: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const { theme } = useTheme();
  const [auroraReady, setAuroraReady] = React.useState(false);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reducedMotion = useReducedMotionPreference();

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el || auroraReady || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAuroraReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "260px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [auroraReady]);

  const [serverResponse, setServerResponse] = React.useState<{
    type: "success" | "unconfigured" | "error";
    message: string;
    whatsappShareHref?: string | null;
    emailSent?: boolean;
    whatsappSent?: boolean;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      fullName: "",
      businessEmail: "",
      companyName: "",
      websiteUrl: "",
      country: "",
      interestedService: preselectedService || SERVICE_OPTIONS[0],
      estimatedBudget: BUDGET_OPTIONS[2],
      projectTimeline: TIMELINE_OPTIONS[1],
      projectDescription: "",
      consentAccepted: false,
      websiteTrap: "",
      formLoadedAt: undefined,
    },
  });

  React.useEffect(() => {
    setValue("formLoadedAt", Date.now());
  }, [setValue, serverResponse]);

  React.useEffect(() => {
    if (preselectedService) {
      const matched = SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === preselectedService.toLowerCase()
      );
      setValue("interestedService", matched ?? preselectedService);
    }
  }, [preselectedService, setValue]);

  const onSubmit = async (values: LeadFormValues) => {
    setServerResponse(null);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (response.status === 503 && data?.configured === false) {
        setServerResponse({
          type: "unconfigured",
          message:
            data.error ||
            "Lead database storage is not yet configured in environment variables. No submission was saved.",
        });
        return;
      }

      if (!response.ok) {
        setServerResponse({
          type: "error",
          message:
            data?.error ||
            "Unable to submit your inquiry right now. Please review your details and try again.",
        });
        return;
      }

      const whatsappShareHref = buildWhatsAppShareUrl(
        siteConfig.contactLinks.whatsapp.href,
        values
      );

      setServerResponse({
        type: "success",
        message:
          data?.message ||
          "Thank you! Your consultation request has been securely recorded. I will review your details and reply shortly.",
        whatsappShareHref,
        emailSent: Boolean(data?.notifications?.emailSent),
        whatsappSent: Boolean(data?.notifications?.whatsappSent),
      });
      reset({
        fullName: "",
        businessEmail: "",
        companyName: "",
        websiteUrl: "",
        country: "",
        interestedService: SERVICE_OPTIONS[0],
        estimatedBudget: BUDGET_OPTIONS[2],
        projectTimeline: TIMELINE_OPTIONS[1],
        projectDescription: "",
        consentAccepted: false,
        websiteTrap: "",
        formLoadedAt: undefined,
      });
    } catch {
      setServerResponse({
        type: "error",
        message:
          "A network error occurred while submitting the form. Please try again.",
      });
    }
  };

  const { contactLinks } = siteConfig;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden bg-[#050508] py-24 sm:py-28"
    >
      {/* Subtle React Bits Aurora background on desktop (mounted lazily when scrolled near) */}
      {auroraReady && isDesktop && !reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-45"
        >
          <Aurora
            colorStops={["#8B5CF6", "#6366F1", "#67E8F9"]}
            amplitude={0.85}
            blend={0.55}
            speed={0.6}
            lightMode={theme === "light"}
            opacity={theme === "light" ? 0.4 : 0.75}
            dpr={1.25}
          />
        </div>
      )}

      {/* Ambient gradient fallback */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.2)_0%,rgba(103,232,249,0.06)_50%,transparent_75%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Cinematic Conversion Headline & Verified Direct Channels */}
          <div className="lg:col-span-5">
            <Badge variant="indigo">Start Your Project</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              Your Next Big Idea Starts Here.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Let&apos;s build intelligent systems that make your business
              faster, smarter and more efficient.
            </p>

            {/* Quick Engagement Options */}
            <div className="mt-6 flex flex-wrap gap-3">
              {contactLinks.booking.href && (
                <a
                  href={contactLinks.booking.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#67E8F9]" aria-hidden="true" />
                  Book a Free Consultation
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setValue("interestedService", "Custom Package / Multiple Services");
                  document.getElementById("fullName")?.focus();
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#11121B]/85 px-4 py-2.5 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#67E8F9]/50 cursor-pointer"
              >
                Request a Project Quote
              </button>
            </div>

            <div className="mt-8 space-y-4">
              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <Globe2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#67E8F9]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#F5F5F7]">
                      International Client Availability
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                      Supporting founders, agencies, and SMBs across the USA,
                      UK, Canada, UAE, and globally with dedicated strategy
                      calls.
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#8B5CF6]"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <h3 className="font-display text-sm font-semibold text-[#F5F5F7]">
                      Direct Contact
                    </h3>
                    <div className="mt-3 space-y-2.5 text-xs">
                      {contactLinks.email.href && (
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-[#A1A1AA]">
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            Email
                          </span>
                          <a
                            href={contactLinks.email.href}
                            className="font-medium text-[#67E8F9] hover:underline"
                          >
                            {contactLinks.email.displayValue}
                          </a>
                        </div>
                      )}

                      {contactLinks.phone.href && (
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-[#A1A1AA]">
                            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                            Phone
                          </span>
                          <a
                            href={contactLinks.phone.href}
                            className="font-medium text-[#67E8F9] hover:underline"
                          >
                            {contactLinks.phone.displayValue}
                          </a>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-3">
                        {contactLinks.linkedin.href && (
                          <a
                            href={contactLinks.linkedin.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[#67E8F9] hover:underline"
                          >
                            <LinkedinIcon className="h-3.5 w-3.5" />
                            <span>LinkedIn</span>
                          </a>
                        )}
                        {contactLinks.github.href && (
                          <a
                            href={contactLinks.github.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[#67E8F9] hover:underline"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {contactLinks.booking.href && (
                          <a
                            href={contactLinks.booking.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[#67E8F9] hover:underline"
                          >
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Calendly</span>
                          </a>
                        )}
                        {contactLinks.whatsapp.href && (
                          <a
                            href={contactLinks.whatsapp.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[#67E8F9] hover:underline"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Glass Inquiry Form (zero distracting effects on inputs) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="glass-panel rounded-3xl p-6 backdrop-blur-xl sm:p-8"
            >
              {/* Anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="websiteTrap">Leave this field empty</label>
                <input
                  id="websiteTrap"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("websiteTrap")}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-xs font-semibold text-[#F5F5F7]"
                  >
                    Full name <span className="text-[#67E8F9]">*</span>
                  </label>
                  <Input
                    id="fullName"
                    placeholder="Alex Morgan"
                    autoComplete="name"
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-rose-400">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="businessEmail"
                    className="mb-1.5 block text-xs font-semibold text-[#F5F5F7]"
                  >
                    Business email <span className="text-[#67E8F9]">*</span>
                  </label>
                  <Input
                    id="businessEmail"
                    type="email"
                    placeholder="alex@company.com"
                    autoComplete="email"
                    {...register("businessEmail")}
                  />
                  {errors.businessEmail && (
                    <p className="mt-1 text-xs text-rose-400">
                      {errors.businessEmail.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="companyName"
                    className="mb-1.5 block text-xs font-semibold text-[#F5F5F7]"
                  >
                    Company name <span className="text-[#67E8F9]">*</span>
                  </label>
                  <Input
                    id="companyName"
                    placeholder="NorthStar Services LLC"
                    autoComplete="organization"
                    {...register("companyName")}
                  />
                  {errors.companyName && (
                    <p className="mt-1 text-xs text-rose-400">
                      {errors.companyName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="websiteUrl"
                    className="mb-1.5 block text-xs font-semibold text-[#F5F5F7]"
                  >
                    Website URL <span className="text-[#A1A1AA]">(optional)</span>
                  </label>
                  <Input
                    id="websiteUrl"
                    type="url"
                    placeholder="https://yourcompany.com"
                    autoComplete="url"
                    {...register("websiteUrl")}
                  />
                  {errors.websiteUrl && (
                    <p className="mt-1 text-xs text-rose-400">
                      {errors.websiteUrl.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="country"
                    className="mb-1.5 block text-xs font-semibold text-[#F5F5F7]"
                  >
                    Country <span className="text-[#67E8F9]">*</span>
                  </label>
                  <Input
                    id="country"
                    placeholder="United States / UK / Canada / UAE"
                    autoComplete="country-name"
                    {...register("country")}
                  />
                  {errors.country && (
                    <p className="mt-1 text-xs text-rose-400">
                      {errors.country.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="interestedService"
                    className="mb-1.5 block text-xs font-semibold text-[#F5F5F7]"
                  >
                    Interested service <span className="text-[#67E8F9]">*</span>
                  </label>
                  <Select
                    id="interestedService"
                    {...register("interestedService")}
                  >
                    {SERVICE_OPTIONS.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </Select>
                  {errors.interestedService && (
                    <p className="mt-1 text-xs text-rose-400">
                      {errors.interestedService.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="estimatedBudget"
                    className="mb-1.5 block text-xs font-semibold text-[#F5F5F7]"
                  >
                    Estimated project budget{" "}
                    <span className="text-[#67E8F9]">*</span>
                  </label>
                  <Select
                    id="estimatedBudget"
                    {...register("estimatedBudget")}
                  >
                    {BUDGET_OPTIONS.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </Select>
                  {errors.estimatedBudget && (
                    <p className="mt-1 text-xs text-rose-400">
                      {errors.estimatedBudget.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="projectTimeline"
                    className="mb-1.5 block text-xs font-semibold text-[#F5F5F7]"
                  >
                    Project timeline <span className="text-[#67E8F9]">*</span>
                  </label>
                  <Select
                    id="projectTimeline"
                    {...register("projectTimeline")}
                  >
                    {TIMELINE_OPTIONS.map((timeline) => (
                      <option key={timeline} value={timeline}>
                        {timeline}
                      </option>
                    ))}
                  </Select>
                  {errors.projectTimeline && (
                    <p className="mt-1 text-xs text-rose-400">
                      {errors.projectTimeline.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="projectDescription"
                  className="mb-1.5 block text-xs font-semibold text-[#F5F5F7]"
                >
                  Project description <span className="text-[#67E8F9]">*</span>
                </label>
                <Textarea
                  id="projectDescription"
                  placeholder="Describe the manual tasks, customer inquiry flow, website goals, or software integrations you want to build..."
                  {...register("projectDescription")}
                />
                {errors.projectDescription && (
                  <p className="mt-1 text-xs text-rose-400">
                    {errors.projectDescription.message}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label className="flex items-start gap-3 text-xs leading-relaxed text-[#A1A1AA] cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#050508] accent-[#8B5CF6]"
                    {...register("consentAccepted")}
                  />
                  <span>
                    I consent to my submitted details being stored securely for
                    the purpose of reviewing this project inquiry and scheduling
                    a consultation, in line with the{" "}
                    <a
                      href="/privacy"
                      className="text-[#67E8F9] underline hover:text-cyan-200"
                    >
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>
                {errors.consentAccepted && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.consentAccepted.message}
                  </p>
                )}
              </div>

              {serverResponse && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed ${serverResponse.type === "success"
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200"
                    : serverResponse.type === "unconfigured"
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-900 dark:text-amber-200"
                      : "border-rose-500/40 bg-rose-500/10 text-rose-900 dark:text-rose-200"
                    }`}
                >
                  {serverResponse.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  )}
                  <div className="space-y-2.5">
                    <div>
                      <p className="font-semibold">
                        {serverResponse.type === "success"
                          ? "Consultation Request Received"
                          : serverResponse.type === "unconfigured"
                            ? "Backend Database Not Configured"
                            : "Submission Error"}
                      </p>
                      <p className="mt-1">{serverResponse.message}</p>
                      {serverResponse.type === "success" && (
                        <p className="mt-1 text-[11px] opacity-85">
                          {serverResponse.emailSent
                            ? "A copy of your request was also emailed automatically."
                            : "Saved securely to the inquiry database."}
                          {serverResponse.whatsappSent
                            ? " Instant WhatsApp notification dispatched."
                            : ""}
                        </p>
                      )}
                    </div>

                    {serverResponse.type === "success" &&
                      serverResponse.whatsappShareHref && (
                        <a
                          href={serverResponse.whatsappShareHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/45 bg-emerald-600 px-3.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-emerald-700"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Share Request on WhatsApp
                        </a>
                      )}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <Magnet
                  padding={36}
                  magnetStrength={2.5}
                  maxOffset={8}
                  wrapperClassName="w-full"
                  innerClassName="w-full"
                >
                  <StarBorder
                    as="button"
                    type="submit"
                    disabled={isSubmitting}
                    theme={theme}
                    color="#8B5CF6"
                    trailColor={theme === "light" ? "#0891B2" : "#67E8F9"}
                    backgroundColor="#6D28D9"
                    textColor="#FFFFFF"
                    borderColor="rgba(255,255,255,0.16)"
                    radius={12}
                    duration={4}
                    className="flex h-12 w-full items-center justify-center gap-2 text-sm font-semibold shadow-[0_0_28px_-6px_rgba(139,92,246,0.75)] cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Submitting Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Book a Free Strategy Call
                      </>
                    )}
                  </StarBorder>
                </Magnet>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
