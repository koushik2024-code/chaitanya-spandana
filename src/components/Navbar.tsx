"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollProgressBar } from "@/components/MotionPrimitives";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/projects", label: "Projects" },
  { href: "/impact", label: "Impact" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/team", label: "Team" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <ScrollProgressBar />
      <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#0E131F]/80 px-4 py-2.5 shadow-2xl backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-3 group pl-1">
            <img
              src="/images/chaitanya-spandana-logo.jpg"
              alt="Chaitanya Spandana Logo"
              className="h-9 w-9 rounded-full bg-white object-contain p-0.5 transition-transform group-hover:scale-105"
            />
            <div className="hidden sm:block">
              <span className="block font-serif text-base font-bold tracking-tight text-white leading-none">
                Chaitanya Spandana
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-400">
                CBIT Hyderabad
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Contact
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex items-center justify-center rounded-full border border-white/15 p-2 text-white lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {open && (
          <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-[#0E131F]/95 p-4 backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-blue-600 px-4 py-2.5 text-center text-sm font-medium text-white"
                >
                  Contact
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-white/15 px-4 py-2.5 text-center text-sm font-medium text-white"
                >
                  Admin
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
