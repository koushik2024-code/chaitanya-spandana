import { RecruitmentFormClient } from "@/components/RecruitmentFormClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Club Recruitment",
  description:
    "Apply to join Chaitanya Spandana's six core departments at CBIT Hyderabad.",
};

export default function RecruitmentPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          CBIT Student Induction
        </p>
        <h1 className="mt-2 font-serif text-5xl text-ink">
          Club Recruitment Portal
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Apply to join one of Chaitanya Spandana&apos;s six departments or
          technical teams (Design, PR &amp; Digital Media, R&amp;I,
          Documentation, Logistics).
        </p>
      </div>
      <RecruitmentFormClient />
    </div>
  );
}
