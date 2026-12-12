import { siteData, getPublicLeadership } from "@/lib/data";
import { TeamTabsClient } from "@/components/TeamTabsClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team & Governance",
  description:
    "Faculty coordinators, executive body, and department leads of Chaitanya Spandana across AY 2024–27.",
};

export default function TeamPage() {
  const rosters = {
    AY_2026_27: getPublicLeadership("AY_2026_27"),
    AY_2025_26: getPublicLeadership("AY_2025_26"),
    AY_2024_25: getPublicLeadership("AY_2024_25"),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Slides 1, 3–8 · Governance & Leadership
        </p>
        <h1 className="mt-3 font-serif text-5xl text-ink sm:text-6xl">
          Our Team
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink-muted">
          Guided by faculty mentors from CBIT and led by student executive
          boards and six department leads each academic year.
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-3xl text-ink">Faculty Coordinators</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {siteData.facultyCoordinators.map((fc) => (
            <div
              key={fc.email}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <p className="font-mono text-xs uppercase text-sage">
                Faculty Coordinator · Dept. of {fc.department}
              </p>
              <h3 className="mt-2 font-serif text-3xl text-ink">{fc.name}</h3>
              <p className="mt-2 font-mono text-xs text-terracotta">
                {fc.email}
              </p>
            </div>
          ))}
        </div>
      </section>

      <TeamTabsClient rosters={rosters} />
    </div>
  );
}
