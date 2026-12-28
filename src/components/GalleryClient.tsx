"use client";
import { createPortal } from "react-dom";

import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { GalleryItem } from "@/lib/data";
import { X, ArrowUpRight } from "lucide-react";
import imageDimensions from "@/data/image-dimensions.json";
const dimensions = imageDimensions as Record<string, { width: number; height: number }>;

export function GalleryClient({
  items,
  domains,
}: {
  items: GalleryItem[];
  domains: string[];
}) {
  const [domain, setDomain] = useState("All");
  const [year, setYear] = useState("All");
  const [active, setActive] = useState<GalleryItem | null>(null);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setActive(null); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (domain !== "All" && item.domain !== domain) return false;
      if (year !== "All" && item.academicYear !== year) return false;
      return true;
    });
  }, [items, domain, year]);

  return (
    <div className="gallery-client">
      <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface p-4">
        <select
        id="gallery-domain"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          aria-label="Filter gallery by initiative"
          className="rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink focus:border-terracotta focus:outline-none"
        >
          <option value="All">All Initiatives ({items.length} photos)</option>
          {domains.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <select
        id="gallery-year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          aria-label="Filter gallery by academic year"
          className="rounded-xl border border-border bg-canvas px-3.5 py-2 text-sm text-ink focus:border-terracotta focus:outline-none"
        >
          <option value="All">All Academic Years</option>
          <option value="2026-27">AY 2026–27</option>
          <option value="2025-26">AY 2025–26</option>
          <option value="2024-25">AY 2024–25</option>
        </select>

        <span className="ml-auto font-mono text-xs text-ink-muted">
          {filtered.length} photographs
        </span>
      </div>

      <div className="mt-8 columns-2 gap-4 space-y-4 sm:columns-3 lg:columns-4">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-border bg-surface text-left"
          >
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              width={dimensions[item.src]?.width}
              height={dimensions[item.src]?.height}
              className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="p-3">
              <p className="text-xs font-semibold text-ink">{item.title}</p>
              <p className="font-mono text-[10px] text-ink-muted">
                {item.date} · {item.domain}
              </p>
            </div>
          </button>
        ))}
      </div>

      {active && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-w-3xl overflow-hidden rounded-2xl bg-canvas p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 rounded-full bg-surface p-2 text-ink hover:bg-border"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={active.src}
              alt={active.title}
              className="max-h-[70vh] w-full rounded-xl object-contain bg-surface"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl text-ink">{active.title}</h3>
                <p className="font-mono text-xs text-ink-muted">
                  AY {active.academicYear} · {active.date} · {active.domain}
                </p>
              </div>
              <Link
                href={`/projects/${active.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-canvas hover:bg-terracotta-dark"
              >
                View Event Report <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>, document.body
      )}
    </div>
  );
}
