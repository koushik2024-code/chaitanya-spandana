import { events, siteData } from "@/lib/data";
import { ProjectsFilterClient } from "@/components/ProjectsFilterClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & Reports",
  description:
    "Explore all 43 social-impact projects and official event reports by Chaitanya Spandana across AY 2024–27.",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Complete Archive · AY 2024–27
        </p>
        <h1 className="mt-3 font-serif text-5xl text-ink sm:text-6xl">
          Projects & Field Reports
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink-muted">
          Every project conducted by Chaitanya Spandana is documented with
          participant records, institutional impact, and original event reports.
        </p>
      </div>

      <ProjectsFilterClient
        events={events}
        domains={siteData.departments}
        initialDomain={params.domain ?? "All"}
      />
    </div>
  );
}
