"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Card } from "@/components/ui/card";

export function ImpactChartsClient({
  yearlyData,
  domainData,
}: {
  yearlyData: { year: string; state: number; national: number; total: number }[];
  domainData: { domain: string; count: number }[];
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="p-6">
        <h3 className="font-serif text-2xl text-ink">
          Events by Academic Year
        </h3>
        <p className="mt-1 text-xs text-ink-muted">
          Verified counts from Presentation Slide 9 (Total: 43 events)
        </p>
        <div className="mt-6 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={yearlyData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="year" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="state" name="State" fill="#103A8C" radius={[6, 6, 0, 0]} />
              <Bar dataKey="national" name="National" fill="#38BDF8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-serif text-2xl text-ink">
          Initiatives Across Six Departments
        </h3>
        <p className="mt-1 text-xs text-ink-muted">
          Mapped to UN Sustainable Development Goals
        </p>
        <div className="mt-6 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={domainData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis type="number" fontSize={12} />
              <YAxis type="category" dataKey="domain" width={140} fontSize={11} />
              <Tooltip />
              <Bar dataKey="count" name="Events" fill="#2563EB" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
