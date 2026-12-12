"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EventItem, GalleryItem, DOMAIN_META } from "@/lib/data";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Sparkles,
} from "lucide-react";

export function InteractiveInitiativesSection({
  departments,
  events,
  leads,
}: {
  departments: string[];
  events: EventItem[];
  leads: { designation: string; name: string; department: string; year: string }[];
}) {
  const [activeDept, setActiveDept] = useState(departments[0]);
  const meta = DOMAIN_META[activeDept];
  const deptEvents = events.filter((e) => e.domain === activeDept);
  const spotlight = deptEvents.slice(0, 3);
  const lead = leads.find((l) =>
    l.designation.toLowerCase().includes(activeDept.split(" ")[0].toLowerCase())
  );

  return (
    <section className="border-b border-border bg-canvas py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sage">
              Interactive Explorer · Six Core Departments
            </p>
            <h2 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
              Explore Our Social Initiatives
            </h2>
          </div>
          <Link
            href="/initiatives"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
          >
            All 6 departments <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Interactive Animated Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {departments.map((dept) => {
            const isActive = dept === activeDept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setActiveDept(dept)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "text-canvas"
                    : "border border-border bg-surface text-ink-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeDeptPill"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-terracotta"
                  />
                )}
                <span className="relative z-10">{dept}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Content Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDept}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 rounded-3xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-6 border-b border-border pb-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium ${meta.color}`}
                  >
                    {meta.sdg}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {deptEvents.length} documented projects
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">
                  {activeDept}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {meta.summary}
                </p>
                {lead && (
                  <p className="mt-3 font-mono text-xs text-ink">
                    AY 2026–27 Lead:{" "}
                    <span className="text-terracotta">{lead.name}</span> (
                    {lead.department}, Year {lead.year})
                  </p>
                )}
              </div>

              <Link
                href={`/projects?domain=${encodeURIComponent(activeDept)}`}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-ink px-5 py-3 text-xs font-semibold text-canvas transition-transform hover:scale-[1.02]"
              >
                View all {deptEvents.length} projects
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {spotlight.map((ev, idx) => (
                <motion.div
                  key={ev.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06, duration: 0.35 }}
                >
                  <Link
                    href={`/projects/${ev.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-canvas transition-all hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="relative h-44 w-full overflow-hidden bg-surface">
                      {ev.photos[0] ? (
                        <img
                          src={ev.photos[0]}
                          alt={ev.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center font-mono text-xs text-ink-muted">
                          Official Report
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-canvas/90 px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink">
                        AY {ev.academicYear}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h4 className="font-serif text-xl text-ink group-hover:text-terracotta">
                          {ev.title}
                        </h4>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                          {ev.impact}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-[11px] text-ink-muted">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {ev.date}
                        </span>
                        <span className="inline-flex items-center gap-1 truncate max-w-[140px]">
                          <MapPin className="h-3 w-3 shrink-0" />
                          {ev.location}
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export function LivePhotoStream({ items }: { items: GalleryItem[] }) {
  const row = items.slice(0, 12);
  return (
    <div className="relative overflow-hidden py-4">
      <motion.div
        className="flex w-max gap-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
      >
        {[...row, ...row].map((photo, idx) => (
          <Link
            key={`${photo.id}-${idx}`}
            href={`/projects/${photo.slug}`}
            className="group relative h-52 w-64 shrink-0 overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <img
              src={photo.src}
              alt={photo.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent p-3 text-canvas">
              <p className="truncate text-xs font-semibold">{photo.title}</p>
              <p className="font-mono text-[10px] text-stone-300">
                {photo.date} · {photo.domain}
              </p>
            </div>
          </Link>
        ))}
      </motion.div>
    </div>
  );
}

export function HeroKineticShowcase({
  totalCollected,
  instagramFollowers,
}: {
  totalCollected: string;
  instagramFollowers: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-4"
      >
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
        >
          <img
            src="/images/events/ganeshotsav-report-2026-2.png"
            alt="Chaitanya Spandana Ganeshotsav volunteers at CBIT"
            className="h-56 w-full object-cover"
          />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border bg-surface p-5"
        >
          <p className="font-mono text-3xl font-medium text-ink">43</p>
          <p className="mt-1 text-xs text-ink-muted">
            Charitable events documented across 3 academic years
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-4 pt-8"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border bg-sage p-5 text-canvas shadow-sm"
        >
          <p className="font-mono text-2xl font-medium">{totalCollected}</p>
          <p className="mt-1 text-xs text-stone-200">
            Community funds raised (AY 2024–27)
          </p>
        </motion.div>
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
        >
          <img
            src="/images/events/bathukamma-chirunavvulu-202627-2.png"
            alt="Bathukamma Chirunavvulu community outreach"
            className="h-56 w-full object-cover"
          />
        </motion.div>
        <div className="flex items-center gap-2 rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-xs text-ink-muted">
          <Sparkles className="h-3.5 w-3.5 text-terracotta" />
          <span>
            <strong className="text-ink">{instagramFollowers}</strong> on{" "}
            @chaitanya.spandana
          </span>
        </div>
      </motion.div>
    </div>
  );
}
