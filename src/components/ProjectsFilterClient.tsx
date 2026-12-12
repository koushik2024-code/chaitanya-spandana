"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { EventItem, DOMAIN_META } from "@/lib/data";
import { Search, Calendar, MapPin, ArrowUpRight, FileText } from "lucide-react";

export function ProjectsFilterClient({
  events,
  domains,
  initialDomain = "All",
}: {
  events: EventItem[];
  domains: string[];
  initialDomain?: string;
}) {
  const [domain, setDomain] = useState(
    domains.includes(initialDomain) ? initialDomain : "All"
  );
  const [year, setYear] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return events.filter((ev) => {
      if (domain !== "All" && ev.domain !== domain) return false;
      if (year !== "All" && ev.academicYear !== year) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          ev.title.toLowerCase().includes(q) ||
          ev.impact.toLowerCase().includes(q) ||
          ev.location.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [events, domain, year, query]);

  return (
    <div>
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 43 projects by title, location, or outcome..."
            className="w-full rounded-xl border border-border bg-canvas py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted focus:border-terracotta focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            aria-label="Filter by initiative domain"
            className="rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
          >
            <option value="All">All Initiatives ({events.length})</option>
            {domains.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            aria-label="Filter by academic year"
            className="rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
          >
            <option value="All">All Years</option>
            <option value="2026-27">AY 2026–27 (3)</option>
            <option value="2025-26">AY 2025–26 (19)</option>
            <option value="2024-25">AY 2024–25 (21)</option>
          </select>
        </div>
      </div>

      <p className="mt-6 font-mono text-xs text-ink-muted">
        Showing {filtered.length} of {events.length} documented projects
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => {
          const meta = DOMAIN_META[project.domain];
          return (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative h-48 w-full overflow-hidden bg-surface">
                {project.photos[0] ? (
                  <img
                    src={project.photos[0]}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-ink-muted">
                    <FileText className="h-7 w-7" />
                    <span className="font-mono text-[11px]">
                      Report Archived
                    </span>
                  </div>
                )}
                <div className="absolute left-3 top-3 flex gap-2">
                  <span className="rounded-full bg-canvas/90 px-2.5 py-1 font-mono text-[11px] font-medium text-ink">
                    AY {project.academicYear}
                  </span>
                  {project.type === "National" && (
                    <span className="rounded-full bg-terracotta px-2.5 py-1 font-mono text-[11px] font-medium text-canvas">
                      National
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                      meta?.color ?? "bg-surface text-ink"
                    }`}
                  >
                    {project.domain}
                  </span>
                  <h2 className="mt-3 font-serif text-2xl text-ink group-hover:text-terracotta">
                    {project.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                    {project.impact}
                  </p>
                </div>

                <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-ink-muted">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {project.date}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-terracotta">
                      Details <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <p className="flex items-center gap-1 truncate">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {project.location}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
