import Link from "next/link";
import { siteData, events, DOMAIN_META } from "@/lib/data";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Initiatives",
  description:
    "Six thematic social-impact departments of Chaitanya Spandana aligned with the UN Sustainable Development Goals.",
};

export default function InitiativesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-sage">
          UN SDG Aligned
        </p>
        <h1 className="mt-3 font-serif text-5xl text-ink sm:text-6xl">
          Our Six Social Initiatives
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink-muted">
          Chaitanya Spandana organises its community outreach through six
          dedicated departments led by student Department Leads each academic
          year.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {siteData.departments.map((dept) => {
          const meta = DOMAIN_META[dept];
          const deptEvents = events.filter((e) => e.domain === dept);
          const lead26 = siteData.leadership.AY_2026_27.departmentLeads.find(
            (l) => l.designation.toLowerCase().includes(dept.split(" ")[0].toLowerCase())
          );
          return (
            <div
              key={dept}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-medium ${meta.color}`}
                  >
                    {meta.sdg}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {deptEvents.length} documented projects
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl text-ink">{dept}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {meta.summary}
                </p>
                {lead26 && (
                  <p className="mt-4 text-xs text-ink-muted">
                    <span className="font-semibold text-ink">
                      AY 2026–27 Lead:
                    </span>{" "}
                    {lead26.name} ({lead26.department}, Year {lead26.year})
                  </p>
                )}
                <div className="mt-5 flex flex-wrap gap-2">
                  {deptEvents.slice(0, 4).map((ev) => (
                    <Link
                      key={ev.slug}
                      href={`/projects/${ev.slug}`}
                      className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-ink hover:border-terracotta hover:text-terracotta"
                    >
                      {ev.title}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="mt-6 border-t border-border pt-4">
                <Link
                  href={`/projects?domain=${encodeURIComponent(dept)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:underline"
                >
                  View all {dept} projects <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
