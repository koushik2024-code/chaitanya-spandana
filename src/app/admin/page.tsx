import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description:
    "Authenticated role-based management console for Chaitanya Spandana databases, projects, and content approval.",
};

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Protected Console
        </p>
        <h1 className="mt-2 font-serif text-5xl text-ink">
          Admin Dashboard
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Manage beneficiary databases (Schools, Orphanages, Old-Age Homes),
          projects, events, volunteers, gallery assets, and team rosters with
          Supabase Row Level Security.
        </p>
      </div>
      <AdminDashboardClient />
    </div>
  );
}
