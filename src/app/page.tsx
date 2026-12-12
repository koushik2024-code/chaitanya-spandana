import Link from "next/link";
import {
  siteData,
  events,
  galleryItems,
  getFeaturedEvents,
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
  PeelStickCard,
  FlagshipDeckPicker,
} from "@/components/SweetTapeMotion";
import {
  ClipReveal,
  MagneticLink,
  HeroEditorialReel,
  HoverPreviewProjectIndex,
} from "@/components/AwwwardsMotion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  HeartHandshake,
  Sparkles,
  FileText,
  Instagram,
  Mic2,
} from "lucide-react";

export default function HomePage() {
  const featured = getFeaturedEvents();
  const indexEvents = events.slice(0, 8);

  const heroSlides = [
    {
      src: "/images/events/ganeshotsav-202425-2-2.png",
      title: "Ganeshotsav Eco-Idols",
      tag: "Environment · CBIT",
      date: "AY 2024–27",
      slug: "ganeshotsav-202627",
    },
    {
      src: "/images/events/bathukamma-chirunavvulu-202627-3.png",
      title: "Bathukamma Chirunavvulu",
      tag: "Elderly Care · Gudimalkapur",
      date: "11.10.2026",
      slug: "bathukamma-chirunavvulu-202627",
    },
    {
      src: "/images/events/voice-of-hyderabad-25-202425-2.png",
      title: "Voice of Hyderabad",
      tag: "National · 370+ Voices",
      date: "AY 2025–26",
      slug: "voice-of-hyderabad-2026-202526",
    },
    {
      src: "/images/events/cool-roof-painting-and-claypot-donation-202425-1.png",
      title: "Cool Roof & Claypots",
      tag: "Rural Relief · Summer",
      date: "26.04.2025",
      slug: "cool-roof-painting-and-claypot-donation-202425",
    },
  ];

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
    <div>
      {/* 1. AWWWARDS EDITORIAL HERO */}
      <section className="relative overflow-hidden border-b border-border bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-ink-muted">
                <span className="h-2 w-2 animate-pulse rounded-full bg-terracotta" />
                CBIT Hyderabad · Est. 30 August 2022 ·{" "}
                {siteData.organisation.tagline}
              </div>

              <div className="mt-6 space-y-1">
                <ClipReveal>
                  <h1 className="font-serif text-5xl leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[5.25rem]">
                    Compassion in
                  </h1>
                </ClipReveal>
                <ClipReveal delay={0.08}>
                  <p className="font-serif text-5xl leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[5.25rem]">
                    action, <span className="italic text-terracotta">rooted</span>
                  </p>
                </ClipReveal>
                <ClipReveal delay={0.16}>
                  <p className="font-serif text-5xl leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[5.25rem]">
                    in community.
                  </p>
                </ClipReveal>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <MagneticLink
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-4 text-sm font-semibold text-canvas shadow-lg shadow-terracotta/20 transition-colors hover:bg-terracotta-dark"
                >
                  Explore 43 Projects &amp; Reports
                  <ArrowRight className="h-4 w-4" />
                </MagneticLink>
                <MagneticLink
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-ink px-7 py-4 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-canvas"
                >
                  Contact Us
                </MagneticLink>
              </div>

              {/* Architectural Telemetry Strip */}
              <div className="mt-12 grid grid-cols-3 gap-4 border-t border-border pt-6">
                <div>
                  <p className="font-mono text-2xl font-medium text-ink sm:text-3xl">
                    43
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Charitable Drives
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-medium text-terracotta sm:text-3xl">
                    370+
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    VOH Voices
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-medium text-sage sm:text-3xl">
                    6
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    UN SDG Domains
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroEditorialReel slides={heroSlides} />
            </div>
          </div>
        </div>
      </section>

      {/* KINETIC MARQUEE */}
      <KineticMarquee items={marqueeItems} />

      {/* 2. ORGANISATION INTRODUCTION & AIM */}
      <section className="border-b border-border bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
                  Our Purpose
                </p>
                <ClipReveal>
                  <h2 className="mt-3 font-serif text-4xl leading-tight text-ink">
                    Guided by the UN Sustainable Development Goals.
                  </h2>
                </ClipReveal>
                <div className="mt-6 rounded-2xl border border-border bg-canvas p-5 text-xs text-ink-muted">
                  <p className="font-mono uppercase tracking-wider text-sage">
                    Faculty Mentors
                  </p>
                  <ul className="mt-2 space-y-1.5 text-ink">
                    {siteData.facultyCoordinators.map((fc) => (
                      <li key={fc.email}>
                        <strong>{fc.name}</strong> ({fc.department})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="lg:col-span-8">
                <blockquote className="rounded-2xl border border-border bg-canvas p-8 font-serif text-2xl leading-relaxed text-ink">
                  “{siteData.introduction.aim}”
                </blockquote>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {siteData.introduction.objectives.map((obj, idx) => (
                    <FadeIn key={obj.id} delay={idx * 0.05}>
                      <div className="h-full rounded-xl border border-border bg-canvas p-5 transition-colors hover:border-terracotta/50">
                        <span className="font-mono text-xs text-terracotta">
                          0{obj.id}
                        </span>
                        <h3 className="mt-2 text-sm font-semibold text-ink">
                          {obj.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                          {obj.description}
                        </p>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 3. INTERACTIVE INITIATIVES EXPLORER */}
      <InteractiveInitiativesSection
        departments={siteData.departments}
        events={events}
        leads={siteData.leadership.AY_2026_27.departmentLeads}
      />

      {/* FLAGSHIP SPOTLIGHT: VOICE OF HYDERABAD */}
      <section className="border-b border-border bg-ink py-20 text-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-stone-700 bg-stone-900 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-terracotta">
                  <Mic2 className="h-3.5 w-3.5" />
                  Flagship Cultural Fundraiser · VOH&apos;23 – VOH&apos;27
                </div>
                <ClipReveal>
                  <h2 className="mt-5 font-serif text-4xl leading-tight text-white sm:text-5xl">
                    Voice of Hyderabad —{" "}
                    <span className="italic text-terracotta">
                      four rounds, 370+ voices
                    </span>
                    , one charitable mission.
                  </h2>
                </ClipReveal>
                <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
                  Chaitanya Spandana&apos;s signature singing competition
                  empowers emerging vocalists across Telangana and beyond while
                  supporting rural outreach, school drives, and elderly care.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4 border-y border-stone-800 py-5">
                  <div>
                    <p className="font-mono text-2xl font-medium text-white sm:text-3xl">
                      370+
                    </p>
                    <p className="mt-1 text-xs text-stone-400">
                      Singers in VOH&apos;26
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-medium text-terracotta sm:text-3xl">
                      4 Rounds
                    </p>
                    <p className="mt-1 text-xs text-stone-400">
                      State &amp; National Editions
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-medium text-emerald-400 sm:text-3xl">
                      Q3 2027
                    </p>
                    <p className="mt-1 text-xs text-stone-400">
                      Next Edition Planned
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <MagneticLink
                    href="/projects/voice-of-hyderabad-2026-202526"
                    className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-3 text-xs font-semibold text-canvas transition-colors hover:bg-terracotta-dark"
                  >
                    Explore VOH&apos;26 Report
                    <ArrowRight className="h-3.5 w-3.5" />
                  </MagneticLink>
                  <MagneticLink
                    href="/projects/voice-of-hyderabad-25-202425"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-600 px-5 py-3 text-xs font-semibold text-white transition-colors hover:border-white"
                  >
                    Explore VOH&apos;25 (National)
                  </MagneticLink>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
                  <img
                    src="/images/events/voice-of-hyderabad-25-202425-1.png"
                    alt="Voice of Hyderabad poster and stage"
                    className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="mt-6 overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
                  <img
                    src="/images/events/voice-of-hyderabad-25-202425-2.png"
                    alt="Voice of Hyderabad performance"
                    className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* INTERACTIVE FLAGSHIP DECK */}
      <section className="border-b border-border bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FlagshipDeckPicker items={featured} />
        </div>
      </section>

      {/* 4. FEATURED PROJECTS (SCROLL PEEL-STICK CARDS) */}
      <section className="border-b border-border bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
                Documented Fieldwork
              </p>
              <ClipReveal>
                <h2 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
                  Featured Projects
                </h2>
              </ClipReveal>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
            >
              Browse all 43 projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, idx) => (
              <PeelStickCard
                key={project.slug}
                initialRotate={idx % 2 === 0 ? -2.5 : 2.5}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-ink bg-canvas shadow-[4px_4px_0px_0px_#1A1C1B] transition-shadow hover:shadow-[8px_8px_0px_0px_#C84B31]"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-surface">
                    {project.photos[0] ? (
                      <img
                        src={project.photos[0]}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-ink-muted">
                        <FileText className="h-8 w-8" />
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded-full border border-ink bg-lime px-3 py-1 font-mono text-[11px] font-bold text-ink">
                      AY {project.academicYear}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-sage">
                        {project.domain}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl text-ink group-hover:text-terracotta">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-ink-muted">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {project.date}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-terracotta">
                        Full Report <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              </PeelStickCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AWWWARDS HOVER-PREVIEW FIELD INDEX */}
      <section className="border-b border-border bg-canvas py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sage">
                Interactive Archive
              </p>
              <ClipReveal>
                <h2 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
                  Latest Reports from the Field
                </h2>
              </ClipReveal>
            </div>
            <Link
              href="/events"
              className="text-sm font-medium text-terracotta hover:underline"
            >
              View all 43 events →
            </Link>
          </div>

          <HoverPreviewProjectIndex items={indexEvents} />
        </div>
      </section>

      {/* 6. ANIMATED IMPACT STATISTICS */}
      <section className="border-b border-border bg-ink py-20 text-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
                Verified Impact
              </p>
              <ClipReveal>
                <h2 className="mt-3 font-serif text-4xl leading-tight">
                  Transparent, student-led social accountability.
                </h2>
              </ClipReveal>
              <p className="mt-4 text-sm leading-relaxed text-stone-300">
                Every event and participant record across our academic years is
                documented and linked directly to official CBIT reports.
              </p>
              <MagneticLink
                href="/impact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold text-canvas hover:bg-terracotta-dark"
              >
                View Full Impact Breakdown
                <ArrowRight className="h-3.5 w-3.5" />
              </MagneticLink>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6">
                <p className="font-mono text-4xl font-medium text-white">
                  <AnimatedCounter
                    value={siteData.consolidatedEventStats.total.total}
                  />
                </p>
                <p className="mt-2 text-sm text-stone-300">
                  Total Charitable Events (41 State · 2 National)
                </p>
              </div>
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6">
                <p className="font-mono text-4xl font-medium text-terracotta">
                  <AnimatedCounter value={370} suffix="+" />
                </p>
                <p className="mt-2 text-sm text-stone-300">
                  Aspiring Singers Empowered at Voice of Hyderabad 2026
                </p>
              </div>
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6">
                <p className="font-mono text-4xl font-medium text-white">
                  <AnimatedCounter value={6} />
                </p>
                <p className="mt-2 text-sm text-stone-300">
                  Core UN SDG-Aligned Departments
                </p>
              </div>
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6">
                <p className="font-mono text-4xl font-medium text-emerald-400">
                  <AnimatedCounter value={121} suffix="+" />
                </p>
                <p className="mt-2 text-sm text-stone-300">
                  Verified Field Photographs &amp; Posters Archived
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LIVE PHOTO STREAM & INSTAGRAM HIGHLIGHTS */}
      <section className="border-b border-border bg-canvas py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
                Live Field Archive
              </p>
              <h2 className="mt-2 font-serif text-4xl text-ink">
                Moments &amp; Press Coverage
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-sm font-medium text-terracotta hover:underline"
            >
              Open Full Gallery ({galleryItems.length} photos) →
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <LivePhotoStream items={galleryItems} />
        </div>

        <div className="mx-auto mt-12 max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border bg-surface p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-terracotta">
                <Instagram className="h-4 w-4" />
                {siteData.organisation.instagramHandle} ·{" "}
                {siteData.organisation.instagramFollowers} Followers
              </span>
              <span className="font-mono text-xs text-ink-muted">
                {siteData.organisation.instagramPosts} posts
              </span>
            </div>
            <h3 className="mt-3 font-serif text-3xl text-ink">
              Community Highlights
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              “{siteData.organisation.tagline}” — Follow live drives,
              recruitments, and Voice of Hyderabad updates.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {siteData.organisation.instagramHighlights?.map((h) => (
                <span
                  key={h}
                  className="rounded-full border border-border bg-canvas px-3 py-1 font-mono text-[11px] text-ink"
                >
                  {h}
                </span>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href={siteData.organisation.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas hover:bg-terracotta"
              >
                Follow on Instagram <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteData.organisation.linktreeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas px-4 py-2 text-xs font-semibold text-ink hover:border-ink"
              >
                Linktree <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PARTNERSHIP & CONTACT CTA */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-sage-light px-4 py-1.5 font-mono text-xs text-sage">
            <Sparkles className="h-3.5 w-3.5" />
            Collaborate With Us
          </div>
          <ClipReveal>
            <h2 className="mt-5 font-serif text-4xl text-ink sm:text-5xl">
              Partner with Chaitanya Spandana or sponsor a community drive.
            </h2>
          </ClipReveal>
          <p className="mx-auto mt-4 max-w-2xl text-base text-ink-muted">
            We welcome alumni, NGOs, schools, and community sponsors to
            collaborate on education, environmental sustainability, and rural
            welfare programmes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <MagneticLink
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-canvas hover:bg-terracotta-dark"
            >
              <HeartHandshake className="h-4 w-4" />
              Contact Coordinators
            </MagneticLink>
          </div>
        </div>
      </section>
    </div>
  );
}
