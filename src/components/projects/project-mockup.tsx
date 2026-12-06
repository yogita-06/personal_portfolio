import type { MockupVariant } from "@/config/projects";

export function ProjectMockup({
  variant,
  title,
}: {
  variant: MockupVariant;
  title: string;
}) {
  return (
    <div
      aria-label={`${title} application preview`}
      className="relative h-48 w-full overflow-hidden rounded-t-2xl border-b border-slate-800/80 bg-[#070A11] p-4"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#6366F1]/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#22D3EE]/10 blur-2xl"
      />

      {/* App Chrome Bar */}
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0D1322] shadow-inner">
        <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#111827]/90 px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-700" />
          </div>
          <span className="truncate font-mono text-[10px] text-slate-400">
            {variant}.app
          </span>
        </div>

        {/* Variant-specific UI preview */}
        <div className="relative flex-1 p-3 text-[10px]">
          {variant === "multi-agent" && (
            <div className="grid h-full grid-cols-3 gap-2">
              <div className="col-span-2 flex flex-col justify-between rounded-lg border border-slate-800 bg-[#080B12] p-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#22D3EE]">
                    Agent Execution Trace
                  </span>
                  <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] text-emerald-300">
                    Grounded
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 rounded bg-slate-900 px-2 py-1 text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" />
                    Planner &rarr; Sub-queries (3)
                  </div>
                  <div className="flex items-center gap-1.5 rounded bg-slate-900 px-2 py-1 text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                    Researcher &rarr; Source Extraction
                  </div>
                  <div className="flex items-center gap-1.5 rounded bg-slate-900 px-2 py-1 text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Synthesizer &rarr; Cited Brief
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-[#6366F1]/30 bg-[#6366F1]/10 p-2">
                <span className="font-semibold text-indigo-200">Sources</span>
                <div className="space-y-1 text-[9px] text-slate-300">
                  <div className="rounded bg-[#080B12]/70 p-1">[1] Ref Doc</div>
                  <div className="rounded bg-[#080B12]/70 p-1">[2] Report</div>
                  <div className="rounded bg-[#080B12]/70 p-1">[3] Spec</div>
                </div>
              </div>
            </div>
          )}

          {variant === "homeserve" && (
            <div className="grid h-full grid-cols-5 gap-2">
              <div className="col-span-3 flex flex-col justify-between rounded-lg border border-slate-800 bg-[#080B12] p-2">
                <span className="font-semibold text-indigo-300">
                  Front Desk Chat
                </span>
                <div className="space-y-1">
                  <div className="rounded bg-slate-800/80 px-2 py-1 text-slate-300">
                    &ldquo;AC not cooling — urgent visit?&rdquo;
                  </div>
                  <div className="rounded border border-[#6366F1]/30 bg-[#6366F1]/15 px-2 py-1 text-indigo-100">
                    Slot matched: Today 2:00 PM
                  </div>
                </div>
              </div>
              <div className="col-span-2 flex flex-col justify-between rounded-lg border border-slate-800 bg-[#080B12] p-2">
                <span className="font-semibold text-[#22D3EE]">Queue</span>
                <div className="space-y-1 text-[9px] text-slate-300">
                  <div className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-emerald-300">
                    Qualified &bull; HVAC
                  </div>
                  <div className="rounded bg-slate-900 px-1.5 py-0.5">
                    Calendar Synced
                  </div>
                  <div className="rounded bg-slate-900 px-1.5 py-0.5">
                    SMS Confirmed
                  </div>
                </div>
              </div>
            </div>
          )}

          {variant === "lead-website" && (
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#080B12] p-2">
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">Conversion Funnel</p>
                  <p className="text-[9px] text-slate-400">
                    Hero CTA &rarr; Qualification &rarr; CRM
                  </p>
                </div>
                <span className="rounded bg-[#4F46E5] px-2 py-1 text-[9px] font-semibold text-white">
                  Book Call
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded border border-slate-800 bg-[#080B12] p-1.5 text-slate-300">
                  Service Pick
                </div>
                <div className="rounded border border-slate-800 bg-[#080B12] p-1.5 text-slate-300">
                  Budget Tier
                </div>
                <div className="rounded border border-[#22D3EE]/35 bg-[#22D3EE]/10 p-1.5 text-[#22D3EE]">
                  Lead Synced
                </div>
              </div>
            </div>
          )}

          {variant === "crm-sales" && (
            <div className="grid h-full grid-cols-3 gap-2">
              {[
                { col: "New", items: ["Inbound Web", "Chat Lead"], color: "border-slate-700" },
                { col: "Qualified", items: ["Discovery Set"], color: "border-[#6366F1]/50" },
                { col: "Proposal", items: ["Follow-Up Active"], color: "border-[#22D3EE]/50" },
              ].map((stage) => (
                <div
                  key={stage.col}
                  className={`flex flex-col gap-1.5 rounded-lg border ${stage.color} bg-[#080B12] p-2`}
                >
                  <span className="font-semibold text-slate-200">
                    {stage.col}
                  </span>
                  {stage.items.map((item) => (
                    <div
                      key={item}
                      className="rounded bg-[#111827] px-1.5 py-1 text-[9px] text-slate-300"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {variant === "voice-receptionist" && (
            <div className="flex h-full flex-col justify-between rounded-lg border border-slate-800 bg-[#080B12] p-2.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#22D3EE]">
                  Inbound Voice Session
                </span>
                <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 text-[9px] text-indigo-200">
                  Summary Ready
                </span>
              </div>
              <div className="flex items-center gap-1 py-1">
                {[30, 70, 45, 90, 55, 80, 40, 65, 85, 50, 35, 60].map(
                  (h, i) => (
                    <span
                      key={i}
                      style={{ height: `${Math.round(h * 0.28)}px` }}
                      className="w-1.5 flex-1 rounded-full bg-gradient-to-t from-[#6366F1] to-[#22D3EE]"
                    />
                  )
                )}
              </div>
              <div className="flex items-center justify-between text-[9px] text-slate-400">
                <span>Intent: Dental Consult</span>
                <span className="text-emerald-300">Booked + Logged</span>
              </div>
            </div>
          )}

          {variant === "ecommerce" && (
            <div className="grid h-full grid-cols-3 gap-2">
              <div className="col-span-2 grid grid-cols-2 gap-1.5">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="flex flex-col justify-between rounded-lg border border-slate-800 bg-[#080B12] p-1.5"
                  >
                    <div className="h-5 rounded bg-gradient-to-br from-slate-800 to-slate-900" />
                    <span className="mt-1 text-[9px] text-slate-300">
                      Item #{n}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-[#6366F1]/35 bg-[#080B12] p-2">
                <span className="font-semibold text-indigo-200">Checkout</span>
                <div className="space-y-1 text-[9px] text-slate-400">
                  <div>Cart Items</div>
                  <div>Shipping</div>
                </div>
                <div className="rounded bg-[#4F46E5] py-1 text-center text-[9px] font-semibold text-white">
                  Pay Now
                </div>
              </div>
            </div>
          )}

          {variant === "booking" && (
            <div className="grid h-full grid-cols-2 gap-2">
              <div className="rounded-lg border border-slate-800 bg-[#080B12] p-2">
                <span className="font-semibold text-slate-200">
                  Availability
                </span>
                <div className="mt-1.5 grid grid-cols-4 gap-1 text-center text-[9px] text-slate-400">
                  {["Mon", "Tue", "Wed", "Thu", "10", "11", "12", "13"].map(
                    (d, idx) => (
                      <span
                        key={d}
                        className={`rounded py-0.5 ${
                          idx === 6
                            ? "bg-[#4F46E5] text-white"
                            : "bg-slate-900"
                        }`}
                      >
                        {d}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-slate-800 bg-[#080B12] p-2">
                <span className="font-semibold text-[#22D3EE]">Time Slots</span>
                <div className="space-y-1 text-[9px]">
                  <div className="rounded border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-2 py-0.5 text-[#22D3EE]">
                    10:30 AM &bull; Selected
                  </div>
                  <div className="rounded bg-slate-900 px-2 py-0.5 text-slate-400">
                    02:00 PM &bull; Open
                  </div>
                </div>
              </div>
            </div>
          )}

          {variant === "document-ai" && (
            <div className="grid h-full grid-cols-2 gap-2">
              <div className="flex flex-col justify-between rounded-lg border border-slate-800 bg-[#080B12] p-2">
                <span className="font-semibold text-slate-200">
                  Contract_v2.pdf
                </span>
                <div className="space-y-1 text-[9px] text-slate-400">
                  <div className="rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-200">
                    Clause 4.2 Modified
                  </div>
                  <div className="rounded bg-slate-900 px-1.5 py-0.5">
                    SLA Terms Verified
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-[#22D3EE]/30 bg-[#080B12] p-2">
                <span className="font-semibold text-[#22D3EE]">
                  Grounded Q&amp;A
                </span>
                <p className="text-[9px] leading-snug text-slate-300">
                  Renewal notice changed from 30 to 45 days [Page 6].
                </p>
              </div>
            </div>
          )}

          {variant === "erp-bi" && (
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="grid grid-cols-3 gap-1.5">
                {["Inventory", "Orders", "AI Brief"].map((tab, i) => (
                  <div
                    key={tab}
                    className={`rounded border px-2 py-1 text-center text-[9px] font-medium ${
                      i === 0
                        ? "border-[#6366F1]/50 bg-[#6366F1]/15 text-indigo-200"
                        : "border-slate-800 bg-[#080B12] text-slate-400"
                    }`}
                  >
                    {tab}
                  </div>
                ))}
              </div>
              <div className="flex flex-1 items-end gap-1.5 rounded-lg border border-slate-800 bg-[#080B12] p-2">
                {[38, 52, 44, 68, 58, 76, 84].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${Math.round(h * 0.55)}%` }}
                    className="flex-1 rounded-t bg-gradient-to-t from-[#6366F1]/80 to-[#22D3EE]/80"
                  />
                ))}
              </div>
            </div>
          )}

          {variant === "resin-atelier" && (
            <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-slate-700 bg-[#080B12] p-3 text-center text-slate-400">
              Pending Owner Verification
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
