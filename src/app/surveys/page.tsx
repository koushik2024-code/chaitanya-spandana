import { SurveyFormClient } from "@/components/SurveyFormClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community Survey System",
  description:
    "Geo-tagged community needs survey intake, faculty approval workflow, and project conversion for Chaitanya Spandana.",
};

export default function SurveysPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Field Needs Assessment
        </p>
        <h1 className="mt-2 font-serif text-5xl text-ink">
          Community Survey System
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          Authenticated club members log field surveys with GPS coordinates and
          needs assessments. Faculty coordinators review and approve surveys
          before converting them into official projects.
        </p>
      </div>
      <SurveyFormClient />
    </div>
  );
}
