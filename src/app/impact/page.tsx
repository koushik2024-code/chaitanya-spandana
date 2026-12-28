import { siteData, events } from "@/lib/data";
import { ImpactChartsClient } from "@/components/ImpactChartsClient";
import { Card, Badge } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Social Impact Dashboard",
  description:
    "Verified 3-year event statistics, UN SDG mapping, charts, and geographical outreach of Chaitanya Spandana.",
};

export default function ImpactPage() {
  const { consolidatedEventStats, departments } = siteData;

  const yearlyData = consolidatedEventStats.byYear.map((row) => ({
    year: row.academicYear,
    state: row.state,
    national: row.national,
    total: row.total,
  }));

  const domainData = departments.map((dept) => ({
    domain: dept.replace("Health, Hygiene & Well-Being", "Health & Hygiene").replace("Sustainable Rural Development", "Rural Dev."),
    count: events.filter((e) => e.domain === dept).length,
  }));

  const verifiedLocations = Array.from(
    new Set(
      events
        .map((e) => e.location)
        .filter((loc) => loc && loc !== "Hyderabad, Telangana")
    )
  ).slice(0, 12);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <Badge>Slide 9 &amp; Verified Reports</Badge>
        <h1 className="mt-3 font-serif text-5xl text-ink sm:text-6xl">
          Live Social Impact Dashboard
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink-muted">
          Verified activity performance, UN SDG alignment, and geographical
          outreach across AY 2024–25, AY 2025–26, and AY 2026–27 (till date).
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <p className="font-mono text-xs uppercase text-ink-muted">Total Events</p>
          <p className="mt-2 font-mono text-4xl font-medium text-ink">
            {consolidatedEventStats.total.total}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {consolidatedEventStats.total.state} State ·{" "}
            {consolidatedEventStats.total.national} National
          </p>
        </Card>
        <Card className="p-6">
          <p className="font-mono text-xs uppercase text-ink-muted">Charitable Drives</p>
          <p className="mt-2 font-mono text-4xl font-medium text-terracotta">
            {consolidatedEventStats.total.charitable}
          </p>
          <p className="mt-1 text-xs text-ink-muted">100% service &amp; welfare oriented</p>
        </Card>
        <Card className="p-6">
          <p className="font-mono text-xs uppercase text-ink-muted">Voice of Hyderabad</p>
          <p className="mt-2 font-mono text-4xl font-medium text-sage">370+</p>
          <p className="mt-1 text-xs text-ink-muted">Aspiring singers empowered (2026)</p>
        </Card>
        <Card className="p-6">
          <p className="font-mono text-xs uppercase text-ink-muted">Core Initiatives</p>
          <p className="mt-2 font-mono text-4xl font-medium text-ink">
            {departments.length}
          </p>
          <p className="mt-1 text-xs text-ink-muted">UN SDG-aligned departments</p>
        </Card>
      </div>

      <div className="mt-12">
        <ImpactChartsClient yearlyData={yearlyData} domainData={domainData} />
      </div>

      <div className="mt-14">
        <h2 className="font-serif text-3xl text-ink">
          Verified Geographical Outreach
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {verifiedLocations.map((loc) => (
            <Card key={loc} className="flex items-center gap-3 p-4">
              <MapPin className="h-4 w-4 shrink-0 text-terracotta" />
              <span className="text-sm text-ink">{loc}</span>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
