"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { ReactNode, useEffect, useRef, useState, MouseEvent } from "react";
import Link from "next/link";
import { EventItem } from "@/lib/data";
import { ArrowUpRight, MapPin, Calendar } from "lucide-react";

const EDITORIAL_EASE = [0.19, 1, 0.22, 1] as const;

export function ClipReveal({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
        viewport={immediate ? undefined : { once: true, amount: 0.05 }}
        transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function MagneticLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  function handleMove(e: MouseEvent<HTMLAnchorElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    x.set(dx);
    y.set(dy);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div style={{ x: sx, y: sy }} className="inline-block">
      <Link
        ref={ref}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={className}
      >
        {children}
      </Link>
    </motion.div>
  );
}

export function HeroEditorialReel({
  slides,
}: {
  slides: {
    src: string;
    title: string;
    tag: string;
    date: string;
    slug: string;
  }[];
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(id);
  }, [slides.length]);

  const current = slides[active] ?? slides[0];

  return (
    <div className="relative rounded-2xl border border-border bg-surface-elevated p-2.5 shadow-sm">
      <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-ink">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.src}
            src={current.src}
            alt={current.title}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-6 text-canvas">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-terracotta px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-canvas">
              {current.tag}
            </span>
            <span className="font-mono text-[11px] text-stone-300">
              {current.date}
            </span>
          </div>
          <Link
            href={`/projects/${current.slug}`}
            className="mt-3 flex items-end justify-between gap-3 group"
          >
            <h2 className="font-serif text-3xl leading-none text-white group-hover:text-stone-200 transition-colors">
              {current.title}
            </h2>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-transform group-hover:scale-105 group-hover:bg-terracotta group-hover:border-terracotta">
              <ArrowUpRight className="h-4 w-4 text-white" />
            </span>
          </Link>

          {/* Progress bars */}
          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {slides.map((s, idx) => (
              <button
                key={s.slug}
                type="button"
                aria-label={`Show ${s.title}`}
                onClick={() => setActive(idx)}
                className="h-1 overflow-hidden rounded-full bg-white/25"
              >
                {idx === active && (
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 4.5, ease: "linear" }}
                    className="h-full bg-terracotta"
                  />
                )}
                {idx < active && <div className="h-full w-full bg-white/75" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HoverPreviewProjectIndex({
  items,
}: {
  items: EventItem[];
}) {
  const [hovered, setHovered] = useState<EventItem | null>(
    items.find((i) => i.photos.length > 0) ?? items[0]
  );

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      <div className="divide-y divide-border border-y border-border lg:col-span-7">
        {items.map((ev, idx) => {
          const isActive = hovered?.slug === ev.slug;
          return (
            <Link
              key={ev.slug}
              href={`/projects/${ev.slug}`}
              onMouseEnter={() => setHovered(ev)}
              className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-surface/60 px-2 sm:px-4"
            >
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span className="font-mono text-xs text-ink-muted">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3
                    className={`font-serif text-2xl transition-colors sm:text-3xl ${
                      isActive ? "text-terracotta" : "text-ink"
                    }`}
                  >
                    {ev.title}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {ev.date}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {ev.location}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] text-sage sm:inline-block">
                  {ev.domain}
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta" />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
        <div className="overflow-hidden rounded-3xl border border-border bg-surface p-3">
          <AnimatePresence mode="wait">
            {hovered && (
              <motion.div
                key={hovered.slug}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              >
                <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-ink">
                  {hovered.photos[0] ? (
                    <img
                      src={hovered.photos[0]}
                      alt={hovered.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center font-mono text-xs text-stone-400">
                      Official Field Report · AY {hovered.academicYear}
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-sage">
                    {hovered.domain} · AY {hovered.academicYear}
                  </p>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                    {hovered.summary}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
