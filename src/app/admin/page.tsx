import { Suspense } from "react";
import type { Metadata } from "next";
import { isAdminConfigured, isAuthenticatedAdmin } from "@/lib/admin-auth";
import { getIntegrationStatus } from "@/lib/supabase";
import { portfolioProjects } from "@/config/projects";
import { AdminDashboardClient } from "@/components/admin/admin-dashboard-client";

export const metadata: Metadata = {
  title: "Admin Console",
  description: "Protected lead management and integration readiness console.",
  robots: {
    index: false,
    follow: false,
  },
};

async function AdminLoader() {
  const authenticated = await isAuthenticatedAdmin();
  const adminConfigured = isAdminConfigured();
  const integrationStatus = getIntegrationStatus();
  const reviewProjects = portfolioProjects.filter((p) => !p.approvedForPublic);

  return (
    <AdminDashboardClient
      initialAuthenticated={authenticated}
      adminConfigured={adminConfigured}
      initialIntegrationStatus={integrationStatus}
      reviewProjects={reviewProjects}
    />
  );
}

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-[#080B12] text-[#F8FAFC]">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-20 text-sm text-[#94A3B8]">
            Loading admin console...
          </div>
        }
      >
        <AdminLoader />
      </Suspense>
    </div>
  );
}
