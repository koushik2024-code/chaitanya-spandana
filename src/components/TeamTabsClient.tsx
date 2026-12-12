"use client";

import { useState } from "react";
import { LeaderMember } from "@/lib/data";

type AYKey = "AY_2026_27" | "AY_2025_26" | "AY_2024_25";

const LABELS: Record<AYKey, string> = {
  AY_2026_27: "AY 2026–27 (Current)",
  AY_2025_26: "AY 2025–26",
  AY_2024_25: "AY 2024–25",
};

export function TeamTabsClient({
  rosters,
}: {
  rosters: Record<
    AYKey,
    { executiveBody: LeaderMember[]; departmentLeads: LeaderMember[] }
  >;
}) {
  const [tab, setTab] = useState<AYKey>("AY_2026_27");
  const current = rosters[tab];

  return (
    <div className="mt-12">
      <div className="flex flex-wrap gap-2 border-b border-border pb-4">
        {(Object.keys(LABELS) as AYKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              tab === key
                ? "bg-terracotta text-canvas"
                : "border border-border bg-surface text-ink-muted hover:text-ink"
            }`}
          >
            {LABELS[key]}
          </button>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="font-serif text-3xl text-ink">Executive Body</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {current.executiveBody.map((m) => (
            <div
              key={`${m.designation}-${m.name}`}
              className="rounded-2xl border border-border bg-surface-elevated p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-terracotta">
                {m.designation}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-ink">{m.name}</h3>
              <p className="mt-1 text-xs text-ink-muted">
                {m.department} · Year {m.year}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <h2 className="font-serif text-3xl text-ink">Department Leads</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {current.departmentLeads.map((m) => (
            <div
              key={`${m.designation}-${m.name}`}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-sage">
                {m.designation}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-ink">{m.name}</h3>
              <p className="mt-1 text-xs text-ink-muted">
                {m.department} · Year {m.year}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
