"use client";

import * as React from "react";
import {
  MessageSquare,
  Bot,
  ListChecks,
  CalendarCheck,
  Database,
  Send,
  Play,
  RotateCcw,
  ChevronRight,
  Info,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  systemDetail: string;
  sampleAction: string;
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "inquiry",
    step: "01",
    title: "Customer Inquiry",
    shortDesc: "Captures inbound web, WhatsApp, or voice requests 24/7.",
    icon: MessageSquare,
    systemDetail:
      "Incoming messages arrive through website chat, contact forms, or WhatsApp webhooks with source metadata.",
    sampleAction: "Visitor asks for HVAC diagnostic availability tomorrow.",
  },
  {
    id: "ai-agent",
    step: "02",
    title: "AI Agent",
    shortDesc: "Responds instantly using your approved knowledge & tone.",
    icon: Bot,
    systemDetail:
      "Knowledge-grounded LLM verifies service policies, answers pricing FAQs, and asks targeted follow-up questions.",
    sampleAction: "AI confirms coverage and asks for ZIP code & time window.",
  },
  {
    id: "qualification",
    step: "03",
    title: "Lead Qualification",
    shortDesc: "Extracts budget, area, urgency & structured contact info.",
    icon: ListChecks,
    systemDetail:
      "Schema validation structures raw conversation text into typed lead attributes and assigns priority tags.",
    sampleAction: "Captured: Alex Rivera • ZIP 78704 • High Urgency.",
  },
  {
    id: "booking",
    step: "04",
    title: "Appointment Booking",
    shortDesc: "Checks real-time availability and proposes open slots.",
    icon: CalendarCheck,
    systemDetail:
      "Queries calendar availability API, reserves the selected consultation window, and prevents double-booking.",
    sampleAction: "Reserved slot: Tomorrow 9:30 AM – 11:00 AM.",
  },
  {
    id: "crm",
    step: "05",
    title: "CRM",
    shortDesc: "Logs full summary, status, and contact record automatically.",
    icon: Database,
    systemDetail:
      "Upserts lead record into Supabase / HubSpot with transcript summary, assigned queue, and booking reference.",
    sampleAction: "CRM status updated to Qualified • Appointment Booked.",
  },
  {
    id: "followup",
    step: "06",
    title: "Automated Follow-up",
    shortDesc: "Dispatches confirmations and scheduled visit reminders.",
    icon: Send,
    systemDetail:
      "Triggers confirmation email/WhatsApp summary immediately and queues a 24-hour / 2-hour reminder job.",
    sampleAction: "Confirmation sent & T-2h SMS/Email reminder queued.",
  },
];

interface DemoStep {
  stepNumber: number;
  label: string;
  stageIndex: number;
  role: "customer" | "ai" | "system";
  message: string;
  payload: Record<string, string>;
}

const DEMO_SEQUENCE: DemoStep[] = [
  {
    stepNumber: 1,
    label: "1. A customer submits an inquiry",
    stageIndex: 0,
    role: "customer",
    message:
      "Hi, our commercial AC unit stopped cooling this afternoon. Do you have an opening tomorrow morning?",
    payload: {
      channel: "Website Front Desk",
      intent: "AC Repair Request",
      urgency: "High",
    },
  },
  {
    stepNumber: 2,
    label: "2. The AI assistant responds",
    stageIndex: 1,
    role: "ai",
    message:
      "I can help arrange a priority technician visit right away. Could you share your name, email, and service ZIP code?",
    payload: {
      knowledgeMatch: "Commercial HVAC Policy",
      responseLatency: "Instant automated reply",
    },
  },
  {
    stepNumber: 3,
    label: "3. Customer information is collected",
    stageIndex: 1,
    role: "customer",
    message:
      "Alex Rivera, alex@northstar-example.com, ZIP 78704. Anytime between 9 AM and 11 AM works.",
    payload: {
      contactName: "Alex Rivera",
      email: "alex@northstar-example.com",
      postalCode: "78704",
    },
  },
  {
    stepNumber: 4,
    label: "4. A lead is qualified",
    stageIndex: 2,
    role: "system",
    message:
      "Lead verified inside active service zone (78704) and tagged as Priority Commercial Diagnostic.",
    payload: {
      serviceArea: "78704 (Verified)",
      qualificationTag: "Qualified • Commercial",
    },
  },
  {
    stepNumber: 5,
    label: "5. An appointment is requested",
    stageIndex: 3,
    role: "ai",
    message:
      "We have a technician window tomorrow at 9:30 AM – 11:00 AM. I have locked this slot in for you.",
    payload: {
      calendarSlot: "Tomorrow 09:30 AM – 11:00 AM",
      bookingStatus: "Confirmed",
    },
  },
  {
    stepNumber: 6,
    label: "6. A CRM record is created",
    stageIndex: 4,
    role: "system",
    message:
      "Structured lead record, conversation summary, and booking metadata synced to CRM pipeline.",
    payload: {
      crmPipeline: "Supabase / HubSpot Synced",
      pipelineStage: "Booked Consultation",
    },
  },
  {
    stepNumber: 7,
    label: "7. A follow-up is prepared",
    stageIndex: 5,
    role: "system",
    message:
      "Booking confirmation dispatched to customer and automated 2-hour pre-arrival reminder scheduled.",
    payload: {
      confirmationEmail: "Dispatched",
      reminderJob: "Queued (T-2h)",
    },
  },
];

export function WorkflowSection() {
  const [selectedStageIdx, setSelectedStageIdx] = React.useState(0);
  const [demoStepCount, setDemoStepCount] = React.useState(2);
  const [isRunning, setIsRunning] = React.useState(false);

  React.useEffect(() => {
    if (!isRunning) return;
    const timer = window.setTimeout(() => {
      if (demoStepCount >= DEMO_SEQUENCE.length) {
        setIsRunning(false);
        return;
      }
      const next = demoStepCount + 1;
      setDemoStepCount(next);
      setSelectedStageIdx(DEMO_SEQUENCE[next - 1].stageIndex);
      if (next >= DEMO_SEQUENCE.length) {
        setIsRunning(false);
      }
    }, 950);
    return () => window.clearTimeout(timer);
  }, [isRunning, demoStepCount]);

  const handleRunDemo = () => {
    setDemoStepCount(1);
    setSelectedStageIdx(0);
    setIsRunning(true);
  };

  const handleNextStep = () => {
    setIsRunning(false);
    const next = demoStepCount < DEMO_SEQUENCE.length ? demoStepCount + 1 : 1;
    setDemoStepCount(next);
    setSelectedStageIdx(DEMO_SEQUENCE[next - 1].stageIndex);
  };

  const handleReset = () => {
    setIsRunning(false);
    setDemoStepCount(1);
    setSelectedStageIdx(0);
  };

  const activeStage = WORKFLOW_STAGES[selectedStageIdx];
  const latestDemoStep =
    DEMO_SEQUENCE[Math.min(demoStepCount - 1, DEMO_SEQUENCE.length - 1)];

  return (
    <section
      id="interactive-demo"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0A0B12] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/40 to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="cyan">Interactive 3D Workflow</Badge>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#A1A1AA]">
                <Info className="h-3.5 w-3.5 text-[#67E8F9]" aria-hidden="true" />
                Simulated automation flow
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              Intelligence That Connects Your Entire Business.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Explore how an inbound inquiry travels across AI triage,
              qualification, calendar scheduling, CRM logging, and automated
              follow-up—or run the live simulated demo below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              onClick={handleRunDemo}
              disabled={isRunning}
              className="bg-[#6D28D9] text-white hover:bg-[#5B21B6]"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              {isRunning ? "Running Simulation..." : "Run Automation Demo"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handleNextStep}
            >
              Step
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={handleReset}
              aria-label="Reset workflow simulation"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Spatial Perspective 3D Workflow Stage (Desktop) & Vertical Pipeline (Mobile) */}
        <div className="relative mt-12 [perspective:1200px]">
          {/* Animated Signal Connector Track on Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-1/2 hidden h-0.5 -translate-y-1/2 overflow-hidden bg-white/[0.08] lg:block"
          >
            <div
              className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#67E8F9] to-[#8B5CF6] transition-all duration-500"
              style={{
                width: `${((selectedStageIdx + 1) / WORKFLOW_STAGES.length) * 100}%`,
              }}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === selectedStageIdx;
              const isCompleted = idx <= selectedStageIdx;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => {
                    setIsRunning(false);
                    setSelectedStageIdx(idx);
                    const matching = DEMO_SEQUENCE.findIndex(
                      (s) => s.stageIndex === idx
                    );
                    if (matching !== -1) setDemoStepCount(matching + 1);
                  }}
                  aria-pressed={isActive}
                  className={cn(
                    "group relative flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 cursor-pointer",
                    "lg:hover:-translate-y-1.5 lg:hover:[transform:rotateX(4deg)_translateY(-6px)]",
                    isActive
                      ? "border-[#67E8F9]/70 bg-[#11121B] shadow-[0_20px_50px_-18px_rgba(139,92,246,0.55)]"
                      : isCompleted
                      ? "border-[#8B5CF6]/35 bg-[#11121B]/80"
                      : "border-white/[0.08] bg-[#11121B]/55 hover:border-white/20"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-xl border transition-colors",
                          isActive
                            ? "border-[#67E8F9]/60 bg-[#6D28D9] text-white"
                            : "border-white/[0.08] bg-[#050508] text-[#67E8F9]"
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono-tech text-xs text-[#A1A1AA]">
                        {stage.step}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-base font-semibold text-[#F5F5F7]">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {stage.shortDesc}
                    </p>
                  </div>

                  {/* Active Signal Indicator */}
                  <div className="mt-4 flex items-center gap-2 pt-2">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-all",
                        isActive
                          ? "bg-[#67E8F9] shadow-[0_0_8px_#67E8F9]"
                          : isCompleted
                          ? "bg-[#8B5CF6]"
                          : "bg-white/20"
                      )}
                    />
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                      {isActive ? "Active Node" : isCompleted ? "Synced" : "Queued"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage Inspector & 7-Step Simulated Demo Feed */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left: 7-Step Simulated Log */}
          <div className="glass-panel rounded-2xl p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                  Simulated 7-Step Automation Execution
                </h3>
              </div>
              <span className="font-mono-tech text-[11px] text-[#A1A1AA]">
                Step {demoStepCount} / {DEMO_SEQUENCE.length}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {DEMO_SEQUENCE.slice(0, demoStepCount).map((step) => (
                <div
                  key={step.stepNumber}
                  className={cn(
                    "rounded-xl border p-3.5 transition-all",
                    step.role === "customer"
                      ? "border-white/[0.08] bg-[#050508]/85"
                      : step.role === "ai"
                      ? "border-[#8B5CF6]/40 bg-[#8B5CF6]/[0.08]"
                      : "border-[#67E8F9]/30 bg-[#67E8F9]/[0.05]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] font-semibold text-[#67E8F9]">
                      {step.label}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                      {step.role}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F5F5F7]/90">
                    {step.message}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Clicked Stage Architecture & Telemetry */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="border-b border-white/[0.08] pb-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8B5CF6]">
                  Stage {activeStage.step} Architecture
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F7]">
                  {activeStage.title}
                </h3>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#050508]/80 p-4">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  How It Works
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F5F5F7]/90">
                  {activeStage.systemDetail}
                </p>
              </div>

              <div className="rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/[0.06] p-4">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#67E8F9]">
                  Structured Data Snapshot
                </p>
                <dl className="mt-2.5 space-y-2 text-xs">
                  {Object.entries(latestDemoStep.payload).map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="font-mono-tech text-[#A1A1AA]">{k}</dt>
                      <dd className="text-right font-medium text-[#F5F5F7]">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-5 pt-2">
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-[#6D28D9] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6]"
              >
                Automate This Workflow in Your Business
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
