import { getPublicLeadership } from "@/lib/data";
import { Card, Badge } from "@/components/ui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alumni Network",
  description:
    "Past executive boards and alumni mentors of Chaitanya Spandana, CBIT Hyderabad.",
};

export default function AlumniPage() {
  const ay2526 = getPublicLeadership("AY_2025_26");
  const ay2425 = getPublicLeadership("AY_2024_25");

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <Badge>Alumni &amp; Past Leadership</Badge>
        <h1 className="mt-3 font-serif text-5xl text-ink">
          Chaitanya Spandana Alumni
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          Honoring past executive boards and department leads from AY 2024–25 and
          AY 2025–26 who built our foundation of service.
        </p>
      </div>

      {[
        { title: "AY 2025–26 Leadership", data: ay2526 },
        { title: "AY 2024–25 Leadership", data: ay2425 },
      ].map((cohort) => (
        <section key={cohort.title} className="mt-12">
          <h2 className="font-serif text-3xl text-ink">{cohort.title}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...cohort.data.executiveBody, ...cohort.data.departmentLeads].map(
              (m) => (
                <Card key={`${cohort.title}-${m.designation}-${m.name}`} className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-terracotta">
                    {m.designation}
                  </p>
                  <p className="mt-1.5 font-serif text-xl text-ink">{m.name}</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {m.department} · Year {m.year}
                  </p>
                </Card>
              )
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
