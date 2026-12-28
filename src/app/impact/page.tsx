import { siteData, events } from "@/lib/data";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Verified 3-year event statistics and community outreach impact of Chaitanya Spandana at CBIT Hyderabad.",
};

export default function ImpactPage() {
  const { consolidatedEventStats, departments } = siteData;

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Slide 9 · Verified Records
        </p>
        <h1 className="mt-3 font-serif text-5xl text-ink sm:text-6xl">
          Our Community Impact
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink-muted">
          Consolidated activity performance and community outreach across AY
          2024–25, AY 2025–26, and AY 2026–27 (till date).
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-surface-elevated p-6">
          <p className="font-mono text-xs uppercase text-ink-muted">
            Total Events
          </p>
          <p className="mt-2 font-mono text-4xl font-medium text-ink">
            {consolidatedEventStats.total.total}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {consolidatedEventStats.total.state} State ·{" "}
            {consolidatedEventStats.total.national} National
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface-elevated p-6">
          <p className="font-mono text-xs uppercase text-ink-muted">
            Charitable Drives
          </p>
          <p className="mt-2 font-mono text-4xl font-medium text-sage">
            {consolidatedEventStats.total.charitable}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            100% service &amp; welfare oriented
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface-elevated p-6">
          <p className="font-mono text-xs uppercase text-ink-muted">
            Voice of Hyderabad
          </p>
          <p className="mt-2 font-mono text-4xl font-medium text-terracotta">
            370+
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Aspiring singers empowered (2026)
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface-elevated p-6">
          <p className="font-mono text-xs uppercase text-ink-muted">
            Core Initiatives
          </p>
          <p className="mt-2 font-mono text-4xl font-medium text-ink">
            {departments.length}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            UN SDG-aligned departments
          </p>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="font-serif text-3xl text-ink">
          Annual Event Performance
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-surface-elevated">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-surface font-mono text-xs uppercase text-ink-muted">
              <tr>
                <th className="px-6 py-4">Academic Year</th>
                <th className="px-6 py-4">State</th>
                <th className="px-6 py-4">National</th>
                <th className="px-6 py-4">Total Events</th>
                <th className="px-6 py-4">Charitable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {consolidatedEventStats.byYear.map((row) => (
                <tr key={row.academicYear}>
                  <td className="px-6 py-4 font-medium text-ink">
                    {row.academicYear}
                  </td>
                  <td className="px-6 py-4 font-mono">{row.state}</td>
                  <td className="px-6 py-4 font-mono">{row.national}</td>
                  <td className="px-6 py-4 font-mono font-semibold">
                    {row.total}
                  </td>
                  <td className="px-6 py-4 font-mono text-sage">
                    {row.charitable}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="font-serif text-3xl text-ink">
          Distribution Across Six Departments
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept) => {
            const count = events.filter((e) => e.domain === dept).length;
            return (
              <div
                key={dept}
                className="rounded-2xl border border-border bg-surface-elevated p-6"
              >
                <p className="font-mono text-3xl font-medium text-terracotta">
                  {count}
                </p>
                <p className="mt-1 font-serif text-2xl text-ink">{dept}</p>
                <p className="mt-1 text-xs text-ink-muted">
                  Documented events (AY 2024–27)
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
