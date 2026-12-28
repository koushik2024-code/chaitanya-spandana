import Link from "next/link";
import { VohPortalClient } from "@/components/VohPortalClient";
import { Card, Badge } from "@/components/ui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voice of Hyderabad Portal",
  description:
    "Official Voice of Hyderabad singing competition portal — registration, audition uploads, QR passes, judging, and certificates.",
};

export default function VoiceOfHyderabadPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <Badge>Flagship Cultural Initiative · VOH&apos;23 – VOH&apos;27</Badge>
        <h1 className="mt-3 font-serif text-5xl text-ink sm:text-6xl">
          Voice of Hyderabad
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Chaitanya Spandana&apos;s flagship four-round singing competition. In
          2026, Voice of Hyderabad provided a stage for{" "}
          <strong className="text-ink">370 aspiring singers</strong>, while
          VOH&apos;25 ran as a National-level edition.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/projects/voice-of-hyderabad-2026-202526"
            className="rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-terracotta"
          >
            Read VOH&apos;26 Report →
          </Link>
          <Link
            href="/projects/voice-of-hyderabad-25-202425"
            className="rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-terracotta"
          >
            Read VOH&apos;25 National Report →
          </Link>
        </div>
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-4">
        {[
          { label: "VOH'26 Singers", value: "370+" },
          { label: "Competition Format", value: "4 Rounds" },
          { label: "VOH'25 Level", value: "National" },
          { label: "Next Edition", value: "Q3 2027" },
        ].map((stat) => (
          <Card key={stat.label} className="p-5">
            <p className="font-mono text-xs uppercase text-ink-muted">
              {stat.label}
            </p>
            <p className="mt-1 font-mono text-3xl font-medium text-terracotta">
              {stat.value}
            </p>
          </Card>
        ))}
      </div>

      <VohPortalClient />
    </div>
  );
}
