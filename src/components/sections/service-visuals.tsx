import * as React from "react";
import { Bot, Check, FileText, PhoneCall, ShoppingBag, Sparkles } from "lucide-react";

export function ServiceMiniatureVisual({ serviceId }: { serviceId: string }) {
  switch (serviceId) {
    case "ai-automation-agents":
      return (
        <div className="relative flex h-32 items-center justify-between gap-2 overflow-hidden rounded-xl border border-white/[0.08] bg-[#050508]/90 px-4 py-3">
          <div className="flex flex-col items-center gap-1.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#67E8F9]/40 bg-[#67E8F9]/10 text-[#67E8F9]">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-mono-tech text-[9px] text-[#A1A1AA]">Trigger</span>
          </div>
          <div className="relative h-px flex-1 bg-gradient-to-r from-[#67E8F9]/60 via-[#8B5CF6] to-[#67E8F9]/60">
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 animate-pulse rounded-full bg-[#67E8F9] shadow-[0_0_8px_#67E8F9]" />
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/60 bg-[#6D28D9]/40 text-white shadow-[0_0_20px_rgba(139,92,246,0.45)]">
              <Bot className="h-4 w-4" />
            </span>
            <span className="font-mono-tech text-[9px] text-[#F5F5F7]">AI Agent</span>
          </div>
          <div className="relative h-px flex-1 bg-gradient-to-r from-[#8B5CF6] to-[#67E8F9]/60" />
          <div className="flex flex-col gap-1">
            <span className="rounded border border-white/10 bg-[#11121B] px-2 py-0.5 font-mono-tech text-[9px] text-[#67E8F9]">
              WhatsApp
            </span>
            <span className="rounded border border-white/10 bg-[#11121B] px-2 py-0.5 font-mono-tech text-[9px] text-indigo-300">
              CRM Sync
            </span>
          </div>
        </div>
      );

    case "ai-chatbots-front-desk":
      return (
        <div className="flex h-32 flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#050508]/90 p-3">
          <div className="max-w-[82%] self-start rounded-lg border border-white/10 bg-[#11121B] px-2.5 py-1.5 text-[10px] text-[#A1A1AA]">
            &ldquo;Do you have slots open tomorrow morning?&rdquo;
          </div>
          <div className="max-w-[85%] self-end rounded-lg border border-[#8B5CF6]/40 bg-[#6D28D9]/25 px-2.5 py-1.5 text-[10px] text-[#F5F5F7]">
            &ldquo;Yes! 10:00 AM is available—shall I reserve it?&rdquo;
          </div>
          <div className="flex items-center justify-between text-[9px] text-[#67E8F9]">
            <span className="font-mono-tech">24/7 Front Desk Active</span>
            <span className="rounded bg-[#67E8F9]/15 px-1.5 py-0.5">Human Handoff Ready</span>
          </div>
        </div>
      );

    case "ai-voice-receptionists":
      return (
        <div className="flex h-32 flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#050508]/90 p-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#67E8F9]">
              <PhoneCall className="h-3 w-3" />
              Inbound Call Handled
            </span>
            <span className="rounded bg-[#8B5CF6]/20 px-1.5 py-0.5 font-mono-tech text-[9px] text-violet-200">
              Summary Logged
            </span>
          </div>
          <div className="flex h-9 items-center gap-1 px-1">
            {[28, 64, 42, 88, 52, 92, 38, 74, 82, 48, 66, 36, 58, 40].map(
              (h, idx) => (
                <span
                  key={idx}
                  style={{ height: `${Math.round(h * 0.34)}px` }}
                  className="flex-1 rounded-full bg-gradient-to-t from-[#8B5CF6] to-[#67E8F9]"
                />
              )
            )}
          </div>
          <div className="flex justify-between font-mono-tech text-[9px] text-[#A1A1AA]">
            <span>Caller: Appointment Request</span>
            <span className="text-emerald-300">CRM Updated</span>
          </div>
        </div>
      );

    case "website-development":
      return (
        <div className="relative h-32 overflow-hidden rounded-xl border border-white/[0.08] bg-[#050508]/90 p-3">
          <div className="rounded-lg border border-white/10 bg-[#11121B] p-2">
            <div className="flex items-center gap-1 border-b border-white/[0.06] pb-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
              <span className="ml-2 font-mono-tech text-[9px] text-[#A1A1AA]">
                conversion-funnel.app
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <div className="space-y-1">
                <div className="h-2 w-24 rounded bg-white/25" />
                <div className="h-1.5 w-16 rounded bg-white/10" />
              </div>
              <span className="rounded bg-[#6D28D9] px-2 py-1 font-mono-tech text-[9px] font-semibold text-white">
                Book Call
              </span>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5 font-mono-tech text-[9px] text-[#A1A1AA]">
            <div className="rounded border border-white/[0.06] bg-[#11121B]/80 px-2 py-1 text-center">
              SEO
            </div>
            <div className="rounded border border-white/[0.06] bg-[#11121B]/80 px-2 py-1 text-center">
              Mobile
            </div>
            <div className="rounded border border-[#67E8F9]/30 bg-[#67E8F9]/10 px-2 py-1 text-center text-[#67E8F9]">
              Fast LCP
            </div>
          </div>
        </div>
      );

    case "ecommerce-development":
      return (
        <div className="grid h-32 grid-cols-3 gap-2 overflow-hidden rounded-xl border border-white/[0.08] bg-[#050508]/90 p-3">
          <div className="col-span-2 grid grid-cols-2 gap-1.5">
            {["Catalog Item", "Variant Pro"].map((label) => (
              <div
                key={label}
                className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#11121B] p-2"
              >
                <div className="flex h-10 items-center justify-center rounded bg-gradient-to-br from-[#8B5CF6]/20 to-[#67E8F9]/10">
                  <ShoppingBag className="h-4 w-4 text-[#67E8F9]" />
                </div>
                <span className="font-mono-tech text-[9px] text-[#F5F5F7]">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-[#8B5CF6]/35 bg-[#11121B] p-2">
            <span className="font-mono-tech text-[9px] text-[#67E8F9]">Order #402</span>
            <span className="inline-flex items-center gap-1 text-[9px] text-emerald-300">
              <Check className="h-3 w-3" /> Paid
            </span>
            <span className="rounded bg-[#6D28D9] py-1 text-center font-mono-tech text-[8px] font-semibold text-white">
              Dispatched
            </span>
          </div>
        </div>
      );

    case "crm-lead-automation":
      return (
        <div className="grid h-32 grid-cols-3 gap-2 overflow-hidden rounded-xl border border-white/[0.08] bg-[#050508]/90 p-3">
          {[
            { col: "New", tag: "Inbound Web", accent: "border-white/15" },
            { col: "Qualified", tag: "Auto-Scored", accent: "border-[#8B5CF6]/50" },
            { col: "Booked", tag: "Follow-up", accent: "border-[#67E8F9]/50" },
          ].map((stage) => (
            <div
              key={stage.col}
              className={`flex flex-col justify-between rounded-lg border ${stage.accent} bg-[#11121B] p-2`}
            >
              <span className="font-mono-tech text-[10px] font-semibold text-[#F5F5F7]">
                {stage.col}
              </span>
              <div className="space-y-1">
                <div className="rounded bg-[#050508] px-1.5 py-1 font-mono-tech text-[9px] text-[#A1A1AA]">
                  {stage.tag}
                </div>
                <div className="h-1.5 w-3/4 rounded bg-[#8B5CF6]/35" />
              </div>
            </div>
          ))}
        </div>
      );

    case "custom-erp-software":
      return (
        <div className="flex h-32 flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#050508]/90 p-3">
          <div className="flex items-center justify-between font-mono-tech text-[9px] text-[#A1A1AA]">
            <span>Operations &amp; Inventory Hub</span>
            <span className="text-[#67E8F9]">PostgreSQL</span>
          </div>
          <div className="flex flex-1 items-end gap-1.5 pt-2">
            {[42, 58, 48, 72, 62, 85, 76, 92].map((val, idx) => (
              <div
                key={idx}
                style={{ height: `${Math.round(val * 0.65)}%` }}
                className="flex-1 rounded-t bg-gradient-to-t from-[#6D28D9] to-[#67E8F9]"
              />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between font-mono-tech text-[9px] text-[#A1A1AA]">
            <span>Stock Levels</span>
            <span>Dispatch Queue</span>
            <span>Reports</span>
          </div>
        </div>
      );

    case "ai-document-data-automation":
    default:
      return (
        <div className="grid h-32 grid-cols-2 gap-2 overflow-hidden rounded-xl border border-white/[0.08] bg-[#050508]/90 p-3">
          <div className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#11121B] p-2">
            <div className="flex items-center gap-1.5 font-mono-tech text-[9px] text-[#F5F5F7]">
              <FileText className="h-3 w-3 text-[#8B5CF6]" />
              Vendor_MSA.pdf
            </div>
            <div className="space-y-1">
              <div className="rounded bg-[#8B5CF6]/20 px-1.5 py-0.5 font-mono-tech text-[8px] text-violet-200">
                Clause 4.2 Highlighted
              </div>
              <div className="h-1.5 w-4/5 rounded bg-white/15" />
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-[#67E8F9]/35 bg-[#11121B] p-2">
            <span className="font-mono-tech text-[9px] text-[#67E8F9]">
              Extracted Answer
            </span>
            <p className="text-[9px] leading-snug text-[#F5F5F7]">
              Notice period updated to 45 days [p. 6].
            </p>
          </div>
        </div>
      );
  }
}
