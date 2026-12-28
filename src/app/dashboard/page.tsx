import { DashboardPortalClient } from "@/components/DashboardPortalClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Operating System Portal",
  description:
    "Role-based portal for Chaitanya Spandana members, department leads, executives, faculty coordinators, and administrators.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Role-Based Workspace
        </p>
        <h1 className="mt-2 font-serif text-5xl text-ink">
          Chaitanya Spandana Portal
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Unified workspace for members, executives, faculty approvals, CMS
          updates, community surveys, VOH judging, and audit logs.
        </p>
      </div>
      <DashboardPortalClient />
    </div>
  );
}
