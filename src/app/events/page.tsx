import Link from "next/link";
import { siteData, events } from "@/lib/data";
import { Metadata } from "next";
import { Calendar, ExternalLink, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Events & Activity Calendar",
  description:
    "Chronological archive of all 43 Chaitanya Spandana events, AY 2026–27 quarterly plan, and meeting documentation.",
};

export default function EventsPage() {
  const { annualCalendar_2026_27, meetings } = siteData;

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-sage">
          Slides 10–13 & 17
        </p>
        <h1 className="mt-3 font-serif text-5xl text-ink sm:text-6xl">
          Events & Annual Calendar
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink-muted">
          Complete event timeline across three academic years, paired with the
          AY 2026–27 quarterly activity plan and executive meeting records.
        </p>
      </div>

      <section className="mt-14">
        <h2 className="font-serif text-3xl text-ink">
          AY 2026–27 Quarterly Activity Calendar
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {annualCalendar_2026_27.quarters.map((q) => (
            <div
              key={q.quarter}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <h3 className="font-serif text-2xl text-terracotta">
                {q.quarter}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                {q.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl text-ink">
            All 43 Conducted Events
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-terracotta hover:underline"
          >
            Filter with photos →
          </Link>
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-surface-elevated">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-surface font-mono text-xs uppercase text-ink-muted">
              <tr>
                <th className="px-5 py-3.5">AY</th>
                <th className="px-5 py-3.5">Event Title</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Domain</th>
                <th className="px-5 py-3.5">Participants</th>
                <th className="px-5 py-3.5">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {events.map((ev) => (
                <tr key={ev.slug} className="hover:bg-surface/60">
                  <td className="px-5 py-3.5 font-mono text-xs text-ink-muted">
                    {ev.academicYear}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-ink">
                    <Link
                      href={`/projects/${ev.slug}`}
                      className="hover:text-terracotta hover:underline"
                    >
                      {ev.title}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-ink-muted">
                    {ev.date}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-sage">{ev.domain}</td>
                  <td className="px-5 py-3.5 font-mono text-xs">
                    {ev.participants ?? "—"}
                  </td>
                  <td className="px-5 py-3.5">
                    <Link
                      href={`/projects/${ev.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-terracotta hover:underline"
                    >
                      View <ArrowRight className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-3xl text-ink">
          Meetings, Records & Documentation
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {meetings.records.map((m) => (
            <div
              key={m.academicYear}
              className="rounded-2xl border border-border bg-surface-elevated p-6"
            >
              <p className="font-mono text-xs uppercase text-terracotta">
                AY {m.academicYear}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {m.dates.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1 font-mono text-xs text-ink"
                  >
                    <Calendar className="h-3 w-3" />
                    {d}
                  </span>
                ))}
              </div>
              <a
                href={m.reportsFolderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-terracotta"
              >
                Open Meeting Minutes <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
