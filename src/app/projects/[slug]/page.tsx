import Link from "next/link";
import { notFound } from "next/navigation";
import { events, getEventBySlug, DOMAIN_META } from "@/lib/data";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { Metadata } from "next";

export function generateStaticParams() {
  return events.map((ev) => ({ slug: ev.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getEventBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} (AY ${project.academicYear})`,
    description: project.impact,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getEventBySlug(slug);
  if (!project) notFound();

  const meta = DOMAIN_META[project.domain];
  const related = events
    .filter((e) => e.domain === project.domain && e.slug !== project.slug)
    .slice(0, 3);
  const validReportUrl =
    project.reportUrl && project.reportUrl.startsWith("https://");

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all projects
      </Link>

      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`rounded-full px-3 py-1 font-mono text-xs font-medium ${
              meta?.color ?? "bg-surface text-ink"
            }`}
          >
            {project.domain}
          </span>
          <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-ink">
            AY {project.academicYear}
          </span>
          <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-ink">
            {project.type} Level
          </span>
          {project.sdgs?.map((sdg) => (
            <span
              key={sdg}
              className="rounded-full border border-terracotta/25 bg-terracotta/10 px-3 py-1 font-mono text-xs text-terracotta"
            >
              {sdg}
            </span>
          ))}
        </div>

        <h1 className="mt-4 font-serif text-4xl text-ink sm:text-6xl">
          {project.title}
        </h1>

        {project.verificationFlags && project.verificationFlags.length > 0 && (
          <div className="mt-5 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-800 dark:text-amber-200">
            <p className="flex items-center gap-2 font-semibold">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Source Record Verification Note
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5">
              {project.verificationFlags.map((flag) => (
                <li key={flag}>{flag}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-6 border-y border-border py-4 text-sm text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <Calendar className="h-4 w-4 text-terracotta" />
            {project.date}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-terracotta" />
            {project.location}
          </span>
          <span className="inline-flex items-center gap-2">
            <Users className="h-4 w-4 text-terracotta" />
            Volunteers:{" "}
            {project.participants === "all"
              ? "All Club Members"
              : project.participants ?? "Not specified"}
          </span>
        </div>
      </div>

      {project.photos.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {project.photos.map((src, i) => (
            <div
              key={src}
              className="overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <img
                src={src}
                alt={`${project.title} — photograph ${i + 1}`}
                className="h-72 w-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section>
            <h2 className="font-serif text-3xl text-ink">
              Introduction & Summary
            </h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              {project.summary}
            </p>
          </section>

          {project.detailedParagraphs &&
            project.detailedParagraphs.length > 1 && (
              <section>
                <h2 className="font-serif text-3xl text-ink">
                  Activities & Detailed Field Report
                </h2>
                <div className="mt-4 space-y-3 rounded-2xl border border-border bg-surface-elevated p-6 text-sm leading-relaxed text-ink-muted">
                  {project.detailedParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </section>
            )}

          <section>
            <h2 className="font-serif text-3xl text-ink">
              Outcomes & Institutional Impact
            </h2>
            <div className="mt-3 flex items-start gap-3 rounded-2xl border border-border bg-surface p-6">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
              <p className="leading-relaxed text-ink">{project.impact}</p>
            </div>
          </section>

          {project.beneficiaries && (
            <section>
              <h2 className="font-serif text-3xl text-ink">Beneficiaries</h2>
              <p className="mt-3 leading-relaxed text-ink-muted">
                {project.beneficiaries}
              </p>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Official Documentation
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Source: Presentation Slide {project.sourceSlide}
              {project.hasExtractedReport
                ? " & Extracted Event Report PDF"
                : ""}
            </p>
            {validReportUrl ? (
              <a
                href={project.reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-4 py-2.5 text-sm font-semibold text-canvas hover:bg-terracotta-dark"
              >
                Open Original Report
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <p className="mt-4 rounded-xl border border-border bg-canvas p-3 text-xs text-ink-muted">
                Original external report link is unavailable in source deck.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-border bg-surface-elevated p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Related Initiative
            </h3>
            <p className="mt-2 font-serif text-2xl text-ink">
              {project.domain}
            </p>
            <p className="mt-1 text-xs text-sage">{meta?.sdg}</p>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              {meta?.summary}
            </p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <div className="mt-16 border-t border-border pt-12">
          <h2 className="font-serif text-3xl text-ink">
            More in {project.domain}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/projects/${rel.slug}`}
                className="rounded-2xl border border-border bg-surface-elevated p-5 transition-colors hover:border-terracotta"
              >
                <p className="font-mono text-[11px] text-ink-muted">
                  AY {rel.academicYear} · {rel.date}
                </p>
                <h3 className="mt-2 font-serif text-xl text-ink">
                  {rel.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-ink-muted">
                  {rel.impact}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
