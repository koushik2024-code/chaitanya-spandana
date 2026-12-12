import { siteData, formatINR } from "@/lib/data";
import { Metadata } from "next";
import { ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Impact & Financials",
  description:
    "Verified 3-year event statistics, fundraising collections, and expenditure transparency of Chaitanya Spandana.",
};

export default function ImpactPage() {
  const { consolidatedEventStats, financials } = siteData;
  const totalCollected = financials.records.reduce(
    (s, r) => s + r.totalCollectedINR,
    0
  );
  const totalUtilised = financials.records.reduce(
    (s, r) => s + r.utilisedINR,
    0
  );
  const totalBalance = financials.records.reduce(
    (s, r) => s + r.balanceINR,
    0
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Slides 9 & 16 · Verified Records
        </p>
        <h1 className="mt-3 font-serif text-5xl text-ink sm:text-6xl">
          Impact & Financial Transparency
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink-muted">
          Consolidated activity performance and audited fundraising collections
          across AY 2024–25, AY 2025–26, and AY 2026–27 (till date).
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
            Total Collected
          </p>
          <p className="mt-2 font-mono text-3xl font-medium text-ink">
            {formatINR(totalCollected)}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            VOH, Ganeshotsav & Sponsorships
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface-elevated p-6">
          <p className="font-mono text-xs uppercase text-ink-muted">
            Funds Utilised
          </p>
          <p className="mt-2 font-mono text-3xl font-medium text-sage">
            {formatINR(totalUtilised)}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Direct event & community welfare
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface-elevated p-6">
          <p className="font-mono text-xs uppercase text-ink-muted">
            Available Balance
          </p>
          <p className="mt-2 font-mono text-3xl font-medium text-terracotta">
            {formatINR(totalBalance)}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Carried forward across years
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
          Funding, Collections & Utilisation
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {financials.records.map((rec) => (
            <div
              key={rec.academicYear}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
                  AY {rec.academicYear}
                </p>
                <p className="mt-2 font-mono text-3xl font-medium text-ink">
                  {formatINR(rec.totalCollectedINR)}
                </p>
                <p className="text-xs text-ink-muted">Total Collected</p>

                <dl className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
                  {rec.sources.sponsorship && (
                    <div className="flex justify-between">
                      <dt className="text-ink-muted">Sponsorship</dt>
                      <dd className="font-mono">
                        {formatINR(rec.sources.sponsorship)}
                      </dd>
                    </div>
                  )}
                  {rec.sources.registrationVOH && (
                    <div className="flex justify-between">
                      <dt className="text-ink-muted">Voice of Hyderabad</dt>
                      <dd className="font-mono">
                        {formatINR(rec.sources.registrationVOH)}
                      </dd>
                    </div>
                  )}
                  {rec.sources.ganeshotsavSales && (
                    <div className="flex justify-between">
                      <dt className="text-ink-muted">Ganeshotsav Sales</dt>
                      <dd className="font-mono">
                        {formatINR(rec.sources.ganeshotsavSales)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-border pt-2">
                    <dt className="text-ink-muted">Utilised</dt>
                    <dd className="font-mono text-sage">
                      {formatINR(rec.utilisedINR)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-medium text-ink">Balance</dt>
                    <dd className="font-mono font-semibold text-terracotta">
                      {formatINR(rec.balanceINR)}
                    </dd>
                  </div>
                </dl>
              </div>

              <a
                href={rec.billsFolderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium text-ink hover:border-ink"
              >
                View Bills & Evidence
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
