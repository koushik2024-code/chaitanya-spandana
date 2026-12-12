"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ReactNode, useRef, useState } from "react";
import Link from "next/link";
import { EventItem } from "@/lib/data";
import { ArrowRight, Calendar, MapPin, RotateCw } from "lucide-react";

export function PeelStickCard({
  children,
  initialRotate = -2,
  className = "",
}: {
  children: ReactNode;
  initialRotate?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [initialRotate, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.4, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ rotate, y, opacity }}
      whileHover={{ y: -6, rotate: initialRotate * -0.4 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function DraggableSticker({
  children,
  className = "",
  rotate = -4,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
}) {
  return (
    <motion.div
      drag
      dragSnapToOrigin
      dragElastic={0.25}
      initial={{ rotate, scale: 0.9, opacity: 0 }}
      animate={{ rotate, scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.07, rotate: 0, cursor: "grab" }}
      whileDrag={{ scale: 1.12, cursor: "grabbing" }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      className={`select-none ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function FlagshipDeckPicker({ items }: { items: EventItem[] }) {
  const [index, setIndex] = useState(0);
  const active = items[index] ?? items[0];

  function next() {
    setIndex((prev) => (prev + 1) % items.length);
  }

  return (
    <div className="rounded-3xl border-2 border-ink bg-sage p-6 text-canvas shadow-[6px_6px_0px_0px_#1A1C1B] sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
        <div>
          <span className="inline-block rounded-full bg-lime px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
            Interactive Field Deck · {index + 1} / {items.length}
          </span>
          <h3 className="mt-2 font-serif text-3xl text-white sm:text-4xl">
            Flip Through Flagship Drives
          </h3>
        </div>
        <button
          type="button"
          onClick={next}
          className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-ink transition-transform hover:scale-105 active:scale-95"
        >
          <RotateCw className="h-3.5 w-3.5" />
          Next Story
        </button>
      </div>

      <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, rotate: -4, scale: 0.94 }}
              animate={{ opacity: 1, rotate: -1.5, scale: 1 }}
              exit={{ opacity: 0, rotate: 4, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="overflow-hidden rounded-2xl border-2 border-lime/60 bg-ink shadow-xl"
            >
              {active.photos[0] && (
                <img
                  src={active.photos[0]}
                  alt={active.title}
                  className="h-72 w-full object-cover"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex flex-wrap gap-2 font-mono text-xs text-lime">
                <span>{active.domain}</span>
                <span>·</span>
                <span>AY {active.academicYear}</span>
              </div>
              <h4 className="mt-2 font-serif text-4xl text-white sm:text-5xl">
                {active.title}
              </h4>
              <p className="mt-4 text-sm leading-relaxed text-stone-200 sm:text-base">
                {active.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-5 font-mono text-xs text-stone-300">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-lime" />
                  {active.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-lime" />
                  {active.location}
                </span>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/projects/${active.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-ink transition-transform hover:scale-105"
                >
                  Open Full Report <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap gap-2">
            {items.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setIndex(i)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                  i === index
                    ? "bg-lime font-bold text-ink"
                    : "border border-white/20 text-stone-300 hover:border-white/60"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
