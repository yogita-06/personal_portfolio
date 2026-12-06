"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Download,
  Lock,
  LogOut,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { LEAD_STATUSES, type LeadRecord, type LeadStatus } from "@/lib/lead-schema";
import type { IntegrationStatus } from "@/lib/supabase";
import type { PortfolioProject } from "@/config/projects";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  adminConfigured: boolean;
  initialIntegrationStatus: IntegrationStatus;
  reviewProjects: PortfolioProject[];
}

export function AdminDashboardClient({
  initialAuthenticated,
  adminConfigured,
  initialIntegrationStatus,
  reviewProjects,
}: AdminDashboardClientProps) {
  const [authenticated, setAuthenticated] = React.useState(initialAuthenticated);
  const [password, setPassword] = React.useState("");
  const [authError, setAuthError] = React.useState<string | null>(null);
  const [authLoading, setAuthLoading] = React.useState(false);

  const [leads, setLeads] = React.useState<LeadRecord[]>([]);
  const [dbConfigured, setDbConfigured] = React.useState(
    initialIntegrationStatus.leadCaptureReady
  );
  const [integrationStatus, setIntegrationStatus] = React.useState(
    initialIntegrationStatus
  );
  const [loadingLeads, setLoadingLeads] = React.useState(false);
  const [leadsMessage, setLeadsMessage] = React.useState<string | null>(null);
  const [statusFilter, setStatusFilter] = React.useState<"all" | LeadStatus>(
    "all"
  );

  const fetchLeads = React.useCallback(async () => {
    setLoadingLeads(true);
    setLeadsMessage(null);
    try {
      const res = await fetch("/api/admin/leads");
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      setDbConfigured(Boolean(data.configured));
      if (data.integrationStatus) {
        setIntegrationStatus(data.integrationStatus);
      }
      if (data.message || data.error) {
        setLeadsMessage(data.message || data.error);
      }
      setLeads(Array.isArray(data.leads) ? data.leads : []);
    } catch {
      setLeadsMessage("Failed to load leads from server.");
    } finally {
      setLoadingLeads(false);
    }
  }, []);

  React.useEffect(() => {
    if (!authenticated) return;
    let active = true;
    fetch("/api/admin/leads")
      .then(async (res) => {
        if (!active) return;
        if (res.status === 401) {
          setAuthenticated(false);
          return;
        }
        const data = await res.json();
        if (!active) return;
        setDbConfigured(Boolean(data.configured));
        if (data.integrationStatus) {
          setIntegrationStatus(data.integrationStatus);
        }
        if (data.message || data.error) {
          setLeadsMessage(data.message || data.error);
        }
        setLeads(Array.isArray(data.leads) ? data.leads : []);
      })
      .catch(() => {
        if (active) {
          setLeadsMessage("Failed to load leads from server.");
        }
      });
    return () => {
      active = false;
    };
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Authentication failed.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setLeads([]);
  };

  const handleStatusChange = async (id: string, nextStatus: LeadStatus) => {
    const previous = leads;
    setLeads((curr) =>
      curr.map((l) => (l.id === id ? { ...l, status: nextStatus } : l))
    );
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: nextStatus }),
      });
      if (!res.ok) {
        setLeads(previous);
      }
    } catch {
      setLeads(previous);
    }
  };

  const filteredLeads = React.useMemo(() => {
    if (statusFilter === "all") return leads;
    return leads.filter((l) => l.status === statusFilter);
  }, [leads, statusFilter]);

  const handleExportCsv = () => {
    const headers = [
      "Created At",
      "Full Name",
      "Business Email",
      "Company",
      "Website",
      "Country",
      "Interested Service",
      "Budget",
      "Timeline",
      "Status",
      "Description",
    ];
    const escape = (val: string | null | undefined) =>
      `"${String(val ?? "").replace(/"/g, '""')}"`;

    const rows = filteredLeads.map((l) =>
      [
        l.created_at,
        l.full_name,
        l.business_email,
        l.company_name,
        l.website_url ?? "",
        l.country,
        l.interested_service,
        l.estimated_budget,
        l.project_timeline,
        l.status,
        l.project_description,
      ]
        .map(escape)
        .join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `yogita-portfolio-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#94A3B8] hover:text-[#22D3EE]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Portfolio
        </Link>

        <div className="glass-panel mt-6 rounded-2xl p-6 sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#6366F1]/40 bg-[#6366F1]/15 text-[#22D3EE]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-[#F8FAFC]">
            Protected Admin Console
          </h1>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Sign in with your configured{" "}
            <code className="text-xs text-[#22D3EE]">
              ADMIN_DASHBOARD_PASSWORD
            </code>{" "}
            to manage leads, export inquiries, and check integration readiness.
          </p>

          {!adminConfigured && (
            <div className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200">
              <strong>Not configured:</strong> Set{" "}
              <code>ADMIN_DASHBOARD_PASSWORD</code> in <code>.env.local</code>{" "}
              to enable admin sign-in.
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="adminPassword"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Admin Password
              </label>
              <Input
                id="adminPassword"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                disabled={!adminConfigured || authLoading}
                required
              />
            </div>

            {authError && (
              <p className="text-xs text-rose-400" role="alert">
                {authError}
              </p>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={!adminConfigured || authLoading}
            >
              {authLoading ? "Signing in..." : "Sign In to Admin"}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#94A3B8] hover:text-[#22D3EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Public Site
          </Link>
          <h1 className="mt-3 flex items-center gap-2.5 font-display text-3xl font-bold text-[#F8FAFC]">
            <ShieldCheck className="h-7 w-7 text-[#22D3EE]" aria-hidden="true" />
            Lead &amp; Integration Console
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={fetchLeads}
            disabled={loadingLeads}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Refresh
          </Button>
          <Button
            type="button"
            variant="cyan"
            size="sm"
            onClick={handleExportCsv}
            disabled={filteredLeads.length === 0}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleLogout}
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Integration Status & Portfolio Review Tracker */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
            Environment &amp; Integration Status
          </h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 text-xs">
            {[
              {
                label: "Supabase URL",
                ready: integrationStatus.supabaseUrlSet,
              },
              {
                label: "Supabase Service Role Key",
                ready: integrationStatus.supabaseServiceKeySet,
              },
              {
                label: "Lead Capture Ready",
                ready: integrationStatus.leadCaptureReady,
              },
              {
                label: "Admin Auth Ready",
                ready: integrationStatus.adminAuthReady,
              },
              {
                label: "Public Contact Email",
                ready: integrationStatus.contactEmailSet,
              },
              {
                label: "Gmail Auto-Email Alerts",
                ready: integrationStatus.emailNotifyReady,
              },
              {
                label: "WhatsApp Auto-Alerts",
                ready: integrationStatus.whatsappNotifyReady,
              },
              {
                label: "LinkedIn Link",
                ready: integrationStatus.linkedinSet,
              },
              {
                label: "WhatsApp Link",
                ready: integrationStatus.whatsappSet,
              },
              {
                label: "Booking Calendar Link",
                ready: integrationStatus.bookingUrlSet,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#080B12]/80 px-3 py-2"
              >
                <span className="text-slate-300">{item.label}</span>
                {item.ready ? (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Configured
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-amber-300">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Pending Env
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
            Portfolio Entries Pending Owner Review
          </h2>
          {reviewProjects.length === 0 ? (
            <p className="mt-3 text-xs text-[#94A3B8]">
              All configured portfolio projects are approved for public display.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {reviewProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-amber-500/35 bg-amber-500/[0.06] p-4 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white">
                      {proj.title}
                    </span>
                    <Badge variant="amber">{proj.status}</Badge>
                  </div>
                  {proj.liveUrl && (
                    <p className="mt-1.5 font-mono text-[11px] text-slate-300">
                      URL: {proj.liveUrl} (Verified:{" "}
                      {proj.liveUrlVerified ? "Yes" : "No / Timed out"})
                    </p>
                  )}
                  {proj.reviewNotes && (
                    <p className="mt-2 leading-relaxed text-amber-100/90">
                      {proj.reviewNotes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Leads Management Section */}
      <div className="glass-panel mt-8 rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              Client Inquiries ({filteredLeads.length})
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Filter by stage, update status, or export leads as CSV.
            </p>
          </div>

          <div className="w-48">
            <Select
              aria-label="Filter leads by status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | LeadStatus)
              }
            >
              <option value="all">All Statuses</option>
              {LEAD_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st.replace("_", " ")}
                </option>
              ))}
            </Select>
          </div>
        </div>

        {(!dbConfigured || leadsMessage) && (
          <div className="mt-4 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs text-amber-200">
            {leadsMessage ||
              "Supabase service role credentials are not configured yet."}
          </div>
        )}

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="py-3 pr-4">Lead</th>
                <th className="py-3 pr-4">Company &amp; Country</th>
                <th className="py-3 pr-4">Service &amp; Budget</th>
                <th className="py-3 pr-4">Description</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-500">
                    {loadingLeads
                      ? "Loading leads..."
                      : "No inquiries found matching the current filter."}
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr key={lead.id} className="align-top hover:bg-slate-900/40">
                    <td className="py-4 pr-4">
                      <p className="font-semibold text-white">
                        {lead.full_name}
                      </p>
                      <p className="text-[#22D3EE]">{lead.business_email}</p>
                    </td>
                    <td className="py-4 pr-4 text-slate-300">
                      <p>{lead.company_name}</p>
                      <p className="text-slate-400">{lead.country}</p>
                      {lead.website_url && (
                        <a
                          href={lead.website_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] text-indigo-300 hover:underline"
                        >
                          Website
                        </a>
                      )}
                    </td>
                    <td className="py-4 pr-4">
                      <p className="font-medium text-slate-200">
                        {lead.interested_service}
                      </p>
                      <p className="text-[#22D3EE]">{lead.estimated_budget}</p>
                      <p className="text-slate-400">{lead.project_timeline}</p>
                    </td>
                    <td className="max-w-xs py-4 pr-4 text-slate-300">
                      <p className="line-clamp-3 leading-relaxed">
                        {lead.project_description}
                      </p>
                    </td>
                    <td className="py-4 pr-4">
                      <Select
                        aria-label={`Status for ${lead.full_name}`}
                        value={lead.status}
                        onChange={(e) =>
                          handleStatusChange(
                            lead.id,
                            e.target.value as LeadStatus
                          )
                        }
                        className="h-8 py-1 text-xs"
                      >
                        {LEAD_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st.replace("_", " ")}
                          </option>
                        ))}
                      </Select>
                    </td>
                    <td className="whitespace-nowrap py-4 text-slate-400">
                      {new Date(lead.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
