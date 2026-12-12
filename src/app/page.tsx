import Link from "next/link";
import {
  siteData,
  events,
  galleryItems,
} from "@/lib/data";
import {
  FadeIn,
  AnimatedCounter,
  KineticMarquee,
} from "@/components/MotionPrimitives";
import {
  InteractiveInitiativesSection,
  LivePhotoStream,
} from "@/components/HomeInteractiveSections";
import {
  ClipReveal,
  MagneticLink,
  HoverPreviewProjectIndex,
} from "@/components/AwwwardsMotion";
import {
  ArrowRight,
  ArrowUpRight,
  HeartHandshake,
  Instagram,
  Mic2,
} from "lucide-react";

export default function HomePage() {
  const indexEvents = events.slice(0, 8);

  const marqueeItems = [
    "Ganeshotsav Eco-Idols",
    "Voice of Hyderabad (370+ Singers)",
    "Grama Jyothi · Mulugu",
    "Swacch Pathashala",
    "Bathukamma Chirunavvulu",
    "Rituchakra · ZPHS Kotaguda",
    "Vastradaan",
    "Cool Roof Painting & Claypots",
    "Paw Protect & Oasis",
    "UN SDG Aligned",
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Subtle Top Radial Cobalt Aura */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.22),transparent_70%)]" />

      {/* 1. CENTERED CINEMATIC HERO + 3-PANEL BENTO SHOWCASE */}
      <section className="relative border-b border-white/10 pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-sky-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400" />
              CBIT Hyderabad · Est. 30 August 2022 · {siteData.organisation.tagline}
            </div>

            <ClipReveal>
              <h1 className="mt-7 font-serif text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-[5.5rem]">
                Compassion in action,{" "}
                <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                  rooted in community.
                </span>
              </h1>
            </ClipReveal>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticLink
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-500"
              >
                Explore 43 Projects &amp; Reports
                <ArrowRight className="h-4 w-4" />
              </MagneticLink>
              <MagneticLink
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10"
              >
                Contact Coordinators
              </MagneticLink>
            </div>
          </div>

          {/* Aligned 3-Panel Hero Photo Bento */}
          <div className="mt-14 grid gap-5 md:grid-cols-12">
            <Link
              href="/projects/ganeshotsav-202627"
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0E131F] md:col-span-6"
            >
              <img
                src="/images/events/ganeshotsav-202425-2-2.png"
                alt="Ganeshotsav volunteers at CBIT"
                className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-sky-400">
                    Environment · CBIT
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                    Ganeshotsav Eco-Idols
                  </h2>
                </div>
                <ArrowUpRight className="h-5 w-5 text-white/70 group-hover:text-sky-400" />
              </div>
            </Link>

            <Link
              href="/projects/bathukamma-chirunavvulu-202627"
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0E131F] md:col-span-3"
            >
              <img
                src="/images/events/bathukamma-chirunavvulu-202627-3.png"
                alt="Bathukamma Chirunavvulu at Prime Geriatrics"
                className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-sky-400">
                  Elderly Care
                </span>
                <h2 className="mt-1 font-serif text-xl font-bold text-white">
                  Bathukamma Chirunavvulu
                </h2>
              </div>
            </Link>

            <Link
              href="/projects/voice-of-hyderabad-2026-202526"
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0E131F] md:col-span-3"
            >
              <img
                src="/images/events/voice-of-hyderabad-25-202425-2.png"
                alt="Voice of Hyderabad singing competition"
                className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-sky-400">
                  370+ Voices
                </span>
                <h2 className="mt-1 font-serif text-xl font-bold text-white">
                  Voice of Hyderabad
                </h2>
              </div>
            </Link>
          </div>

          {/* Aligned 4-Column Metric Strip */}
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-[#0E131F] p-5">
              <p className="font-mono text-3xl font-semibold text-white">
                <AnimatedCounter value={43} />
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Charitable Events (AY 2024–27)
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0E131F] p-5">
              <p className="font-mono text-3xl font-semibold text-sky-400">
                <AnimatedCounter value={370} suffix="+" />
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Singers in Voice of Hyderabad
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0E131F] p-5">
              <p className="font-mono text-3xl font-semibold text-white">
                <AnimatedCounter value={6} />
              </p>
              <p className="mt-1 text-xs text-slate-400">
                UN SDG-Aligned Departments
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0E131F] p-5">
              <p className="font-mono text-3xl font-semibold text-blue-400">
                <AnimatedCounter value={121} suffix="+" />
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Verified Field Photographs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC MARQUEE */}
      <KineticMarquee items={marqueeItems} />

      {/* 3. INTERACTIVE INITIATIVES EXPLORER */}
      <InteractiveInitiativesSection
        departments={siteData.departments}
        events={events}
        leads={siteData.leadership.AY_2026_27.departmentLeads}
      />

      {/* 4. VOICE OF HYDERABAD — FLAGSHIP BENTO */}
      <section className="border-b border-white/10 bg-[#0E131F] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-sky-300">
                  <Mic2 className="h-3.5 w-3.5" />
                  Flagship Cultural Event · VOH&apos;23 – VOH&apos;27
                </div>
                <h2 className="mt-5 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
                  Voice of Hyderabad — four rounds, 370+ voices, one mission.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Chaitanya Spandana&apos;s signature singing competition
                  empowers emerging vocalists across Telangana and beyond while
                  supporting rural outreach, school drives, and elderly care.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-6 border-y border-white/10 py-6">
                  <div>
                    <p className="font-mono text-2xl font-semibold text-white sm:text-3xl">
                      370+
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Singers in VOH&apos;26
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-semibold text-sky-400 sm:text-3xl">
                      4 Rounds
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      State &amp; National
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-semibold text-blue-400 sm:text-3xl">
                      Q3 2027
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Next Edition Planned
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <MagneticLink
                    href="/projects/voice-of-hyderabad-2026-202526"
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    Explore VOH&apos;26 Report
                    <ArrowRight className="h-3.5 w-3.5" />
                  </MagneticLink>
                  <MagneticLink
                    href="/projects/voice-of-hyderabad-25-202425"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Explore VOH&apos;25 (National)
                  </MagneticLink>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07090E]">
                  <img
                    src="/images/events/voice-of-hyderabad-25-202425-1.png"
                    alt="Voice of Hyderabad poster"
                    className="h-80 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07090E]">
                  <img
                    src="/images/events/voice-of-hyderabad-25-202425-2.png"
                    alt="Voice of Hyderabad stage"
                    className="h-80 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 5. HOVER-PREVIEW FIELD INDEX */}
      <section className="border-b border-white/10 bg-[#07090E] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                Interactive Archive
              </p>
              <h2 className="mt-2 font-serif text-4xl font-bold text-white sm:text-5xl">
                Latest Reports from the Field
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:underline"
            >
              Browse all 43 projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <HoverPreviewProjectIndex items={indexEvents} />
        </div>
      </section>

      {/* 6. LIVE PHOTO STREAM & COMMUNITY CONNECT */}
      <section className="bg-[#0E131F] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                Live Field Archive
              </p>
              <h2 className="mt-2 font-serif text-4xl font-bold text-white">
                Moments &amp; Press Coverage
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-sm font-medium text-sky-400 hover:underline"
            >
              Open Full Gallery ({galleryItems.length} photos) →
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <LivePhotoStream items={galleryItems} />
        </div>

        <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#141B2D] p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-400">
                    <Instagram className="h-4 w-4" />
                    {siteData.organisation.instagramHandle} ·{" "}
                    {siteData.organisation.instagramFollowers} Followers
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {siteData.organisation.instagramPosts} posts
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl font-bold text-white">
                  Community Highlights
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {siteData.organisation.instagramHighlights?.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-white/10 bg-[#07090E] px-3 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={siteData.organisation.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#07090E] hover:bg-sky-300"
                >
                  Follow on Instagram <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={siteData.organisation.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  Linktree <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-950/60 to-[#0E131F] p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
                  Collaborate With Us
                </p>
                <h3 className="mt-3 font-serif text-3xl font-bold text-white">
                  Partner with Chaitanya Spandana or sponsor a community drive.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  We welcome alumni, NGOs, schools, and community sponsors to
                  collaborate on education, environmental sustainability, and
                  rural welfare programmes.
                </p>
              </div>
              <div className="mt-8">
                <MagneticLink
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  <HeartHandshake className="h-4 w-4" />
                  Contact Coordinators
                </MagneticLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
