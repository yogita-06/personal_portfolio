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
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface StageInfo {
  id: string;
  step: number;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  whatHappens: string;
  systemAction: string;
}

const workflowStages: StageInfo[] = [
  {
    id: "inquiry",
    step: 1,
    label: "Customer inquiry",
    shortLabel: "Customer Inquiry",
    icon: MessageSquare,
    whatHappens:
      "A visitor reaches out on your website, WhatsApp, or after-hours chat asking about availability or pricing.",
    systemAction:
      "Webhook receives inbound message with channel metadata and timestamp.",
  },
  {
    id: "assistant",
    step: 2,
    label: "AI assistant",
    shortLabel: "AI Assistant",
    icon: Bot,
    whatHappens:
      "The knowledge-grounded AI assistant responds immediately in a helpful tone using your approved service details.",
    systemAction:
      "Retrieves verified business FAQ/service rules and generates a tailored response.",
  },
  {
    id: "qualification",
    step: 3,
    label: "Lead qualification",
    shortLabel: "Lead Qualification",
    icon: ListChecks,
    whatHappens:
      "Collects key details naturally: service needed, location/area, urgency, name, and email/phone.",
    systemAction:
      "Extracts validated JSON fields and assigns a priority/category tag.",
  },
  {
    id: "booking",
    step: 4,
    label: "Appointment booking",
    shortLabel: "Appointment Booking",
    icon: CalendarCheck,
    whatHappens:
      "Checks open calendar windows and lets the customer confirm a preferred consultation or visit slot.",
    systemAction:
      "Reserves provisional slot and generates calendar event + booking reference.",
  },
  {
    id: "crm",
    step: 5,
    label: "CRM",
    shortLabel: "CRM Sync",
    icon: Database,
    whatHappens:
      "Creates or updates the lead record with conversation summary, contact info, and scheduled slot.",
    systemAction:
      "Upserts lead record in Supabase / HubSpot with stage = 'Booked'.",
  },
  {
    id: "followup",
    step: 6,
    label: "Follow-up",
    shortLabel: "Automated Follow-Up",
    icon: Send,
    whatHappens:
      "Sends an instant confirmation message plus scheduled reminders before the appointment.",
    systemAction:
      "Queues confirmation email/WhatsApp and 24-hour reminder trigger.",
  },
];

interface ConversationTurn {
  role: "customer" | "ai";
  stageIndex: number;
  tag: string;
  text: string;
  capturedFields: Record<string, string>;
}

interface DemoScenario {
  id: string;
  label: string;
  businessName: string;
  turns: ConversationTurn[];
}

const scenarios: DemoScenario[] = [
  {
    id: "hvac",
    label: "Home Services (HVAC)",
    businessName: "NorthStar HVAC & Cooling (Sample)",
    turns: [
      {
        role: "customer",
        stageIndex: 0,
        tag: "Customer Inquiry",
        text: "Hi, our upstairs AC stopped blowing cold air today. Do you have any technicians available tomorrow?",
        capturedFields: {
          channel: "Web Front Desk",
          intent: "AC Repair Inquiry",
          urgency: "High (No cooling)",
        },
      },
      {
        role: "ai",
        stageIndex: 1,
        tag: "AI Response",
        text: "I can certainly help get a technician scheduled for you. Could you share your postal/ZIP code and your preferred time window (morning or afternoon)?",
        capturedFields: {
          channel: "Web Front Desk",
          intent: "AC Repair Inquiry",
          status: "Collecting service area & slot preference",
        },
      },
      {
        role: "customer",
        stageIndex: 2,
        tag: "Lead Information Collection",
        text: "We are in ZIP 78704. Tomorrow morning would be great. Name is Alex Rivera, alex@example-client.com.",
        capturedFields: {
          contact: "Alex Rivera (alex@example-client.com)",
          serviceArea: "78704 (Verified)",
          serviceType: "HVAC Diagnostics",
          preferredWindow: "Tomorrow Morning",
        },
      },
      {
        role: "ai",
        stageIndex: 3,
        tag: "Appointment Request",
        text: "Thank you, Alex! Area 78704 is in our service zone. I have a technician opening tomorrow at 9:30 AM – 11:00 AM. Would you like me to lock that in?",
        capturedFields: {
          contact: "Alex Rivera",
          proposedSlot: "Tomorrow 9:30 AM – 11:00 AM",
          qualification: "Qualified • Service Zone Match",
        },
      },
      {
        role: "customer",
        stageIndex: 4,
        tag: "Customer Confirms Slot",
        text: "Yes, 9:30 AM works perfectly. Please book it.",
        capturedFields: {
          crmStage: "Appointment Booked",
          calendarEvent: "Confirmed (Tomorrow 9:30 AM)",
          assignedTo: "Dispatch Queue #2",
        },
      },
      {
        role: "ai",
        stageIndex: 5,
        tag: "Confirmation & Follow-Up",
        text: "You're all set for tomorrow at 9:30 AM – 11:00 AM! I've emailed your booking summary and scheduled a reminder 2 hours before arrival.",
        capturedFields: {
          crmStage: "Synced & Confirmed",
          emailConfirmation: "Sent to alex@example-client.com",
          reminderWorkflow: "Scheduled (T-2h SMS/Email)",
        },
      },
    ],
  },
  {
    id: "dental",
    label: "Dental Clinic",
    businessName: "Harborview Dental Studio (Sample)",
    turns: [
      {
        role: "customer",
        stageIndex: 0,
        tag: "Customer Inquiry",
        text: "Hello, I'm a new patient looking to book a routine cleaning and checkup next week. Do you have evening slots?",
        capturedFields: {
          channel: "Website Chat",
          intent: "New Patient Exam & Cleaning",
          preference: "Evening availability",
        },
      },
      {
        role: "ai",
        stageIndex: 1,
        tag: "AI Response",
        text: "Welcome! Yes, we offer evening appointments on Tuesdays and Thursdays until 7:00 PM. May I have your full name and email to check exact openings?",
        capturedFields: {
          channel: "Website Chat",
          policyMatch: "Evening hours Tue/Thu",
          status: "Collecting patient details",
        },
      },
      {
        role: "customer",
        stageIndex: 2,
        tag: "Lead Information Collection",
        text: "I'm Maya Patel, maya.p@example-patient.com. Thursday evening after 5 PM would work best.",
        capturedFields: {
          patientName: "Maya Patel",
          email: "maya.p@example-patient.com",
          visitType: "New Patient Cleaning",
          preferredWindow: "Thursday after 5:00 PM",
        },
      },
      {
        role: "ai",
        stageIndex: 3,
        tag: "Appointment Request",
        text: "Thanks, Maya! We have Thursday at 5:30 PM available with Dr. Chen. Would you like me to reserve that appointment?",
        capturedFields: {
          patientName: "Maya Patel",
          proposedSlot: "Thursday 5:30 PM",
          provider: "Dr. Chen",
        },
      },
      {
        role: "customer",
        stageIndex: 4,
        tag: "Patient Confirms",
        text: "Yes, please reserve Thursday at 5:30 PM.",
        capturedFields: {
          crmStage: "New Patient Booked",
          appointment: "Thursday 5:30 PM",
          intakeForm: "Queued for patient",
        },
      },
      {
        role: "ai",
        stageIndex: 5,
        tag: "Confirmation & Follow-Up",
        text: "Confirmed for Thursday at 5:30 PM! I've sent your confirmation and a digital new-patient intake link, plus a reminder for 24 hours before your visit.",
        capturedFields: {
          crmStage: "Synced & Confirmed",
          intakeLink: "Dispatched via email",
          reminderWorkflow: "Scheduled (24h prior)",
        },
      },
    ],
  },
];

export function InteractiveDemoSection() {
  const [scenarioId, setScenarioId] = React.useState(scenarios[0].id);
  const [activeStage, setActiveStage] = React.useState(0);
  const [visibleTurnsCount, setVisibleTurnsCount] = React.useState(2);
  const [isPlaying, setIsPlaying] = React.useState(false);

  const scenario =
    scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];

  React.useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      if (visibleTurnsCount >= scenario.turns.length) {
        setIsPlaying(false);
        return;
      }
      const nextCount = visibleTurnsCount + 1;
      setVisibleTurnsCount(nextCount);
      setActiveStage(scenario.turns[nextCount - 1].stageIndex);
      if (nextCount >= scenario.turns.length) {
        setIsPlaying(false);
      }
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [isPlaying, visibleTurnsCount, scenario]);

  const handleStageClick = (index: number) => {
    setIsPlaying(false);
    setActiveStage(index);
    const matchingTurnIndex = scenario.turns.findIndex(
      (t) => t.stageIndex === index
    );
    if (matchingTurnIndex !== -1) {
      setVisibleTurnsCount(matchingTurnIndex + 1);
    }
  };

  const handleScenarioSwitch = (id: string) => {
    setIsPlaying(false);
    setScenarioId(id);
    setActiveStage(0);
    setVisibleTurnsCount(2);
  };

  const handleNextStep = () => {
    setIsPlaying(false);
    if (visibleTurnsCount < scenario.turns.length) {
      const next = visibleTurnsCount + 1;
      setVisibleTurnsCount(next);
      setActiveStage(scenario.turns[next - 1].stageIndex);
    } else {
      setVisibleTurnsCount(1);
      setActiveStage(0);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setVisibleTurnsCount(1);
    setActiveStage(0);
  };

  const currentTurn =
    scenario.turns[Math.min(visibleTurnsCount - 1, scenario.turns.length - 1)];
  const currentStage = workflowStages[activeStage];

  return (
    <section
      id="interactive-demo"
      className="border-b border-slate-800/70 bg-[#0B101B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan">Interactive Simulation</Badge>
              <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                <Info className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                Simulated conversation demonstrating real workflow architecture
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              See How AI Automation Handles a Lead From Inquiry to Follow-Up
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              Click any stage in the pipeline below or step through the
              simulated customer conversation to inspect how AI qualifies leads,
              schedules appointments, updates your CRM, and sends confirmations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {scenarios.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleScenarioSwitch(sc.id)}
                aria-pressed={sc.id === scenarioId}
                className={cn(
                  "rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  sc.id === scenarioId
                    ? "border-[#4F46E5] bg-[#4F46E5] text-white dark:border-[#6366F1] dark:bg-[#6366F1]/20 dark:text-white"
                    : "border-slate-800 bg-[#111827] text-[#94A3B8] hover:text-slate-950 dark:hover:text-white"
                )}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clickable 6-Stage Pipeline Bar */}
        <div
          role="tablist"
          aria-label="Automation workflow stages"
          className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
        >
          {workflowStages.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeStage;
            return (
              <button
                key={stage.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleStageClick(idx)}
                className={cn(
                  "relative flex flex-col gap-2 rounded-xl border p-3.5 text-left transition-all cursor-pointer",
                  isActive
                    ? "border-[#22D3EE]/70 bg-[#111827] shadow-[0_0_24px_-10px_rgba(34,211,238,0.55)]"
                    : "border-slate-800/90 bg-[#080B12]/70 hover:border-slate-700"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-[#080B12] text-[#22D3EE]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    0{stage.step}
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#F8FAFC]">
                  {stage.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split View: Simulated Conversation + Live System Inspector */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Conversation Pane */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                    Simulated Customer Conversation
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                    {scenario.businessName}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      if (visibleTurnsCount >= scenario.turns.length) {
                        setVisibleTurnsCount(1);
                        setActiveStage(0);
                      }
                      setIsPlaying(true);
                    }}
                    disabled={isPlaying}
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    {isPlaying ? "Simulating..." : "Play Flow"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={handleNextStep}
                  >
                    Step
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={handleReset}
                    aria-label="Reset simulation"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="mt-5 space-y-3.5">
                {scenario.turns.slice(0, visibleTurnsCount).map((turn, idx) => (
                  <div
                    key={`${scenario.id}-${idx}`}
                    className={cn(
                      "flex flex-col rounded-xl border p-4 transition-all",
                      turn.role === "customer"
                        ? "border-slate-800 bg-[#080B12]/90"
                        : "border-[#6366F1]/35 bg-[#6366F1]/[0.09]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={cn(
                          "font-semibold uppercase tracking-wider",
                          turn.role === "customer"
                            ? "text-slate-400"
                            : "text-indigo-300"
                        )}
                      >
                        {turn.role === "customer"
                          ? "Prospect"
                          : "AI Front Desk"}
                      </span>
                      <span className="rounded-full border border-slate-700/80 bg-[#080B12] px-2 py-0.5 text-[10px] text-[#22D3EE]">
                        {turn.tag}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      {turn.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-5 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
              Interactive Simulation Notice: Responses above are pre-scripted to
              demonstrate the data flow cleanly without live API charges.
            </p>
          </div>

          {/* Live Stage & CRM Inspector */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5">
            <div className="space-y-5">
              <div className="border-b border-slate-800/80 pb-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  Stage {currentStage.step} of {workflowStages.length} Inspector
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#F8FAFC]">
                  {currentStage.shortLabel}
                </h3>
              </div>

              <div className="rounded-xl border border-slate-800/80 bg-[#080B12]/80 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  What Happens Here
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {currentStage.whatHappens}
                </p>
              </div>

              <div className="rounded-xl border border-[#22D3EE]/25 bg-[#22D3EE]/[0.05] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                  Backend System Action
                </p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-cyan-100">
                  {currentStage.systemAction}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800/80 bg-[#080B12]/90 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Structured Payload &amp; CRM State
                </p>
                <dl className="mt-3 space-y-2 text-xs">
                  {Object.entries(currentTurn.capturedFields).map(
                    ([key, value]) => (
                      <div
                        key={key}
                        className="flex items-start justify-between gap-3 border-b border-slate-800/60 pb-1.5 last:border-b-0 last:pb-0"
                      >
                        <dt className="font-mono text-slate-400">{key}</dt>
                        <dd className="text-right font-medium text-slate-200">
                          {value}
                        </dd>
                      </div>
                    )
                  )}
                </dl>
              </div>
            </div>

            <div className="mt-5 pt-2">
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center rounded-lg border border-[#6366F1]/45 bg-[#6366F1]/15 px-4 py-2.5 text-xs font-semibold text-indigo-200 transition-colors hover:bg-[#4F46E5] hover:text-white"
              >
                Build This Workflow for Your Business
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
