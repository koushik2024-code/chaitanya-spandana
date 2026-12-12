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
  HeroEditorialReel,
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
      {/* 1. ARCHITECTURAL EDITORIAL HERO */}
      <section className="border-b border-border bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                <span className="h-2 w-2 rounded-full bg-terracotta" />
                CBIT Hyderabad · Est. 30 August 2022
              </div>

              <div className="mt-4 space-y-1">
                <ClipReveal immediate>
                  <h1 className="font-serif text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                    Compassion in action,
                  </h1>
                </ClipReveal>
                <ClipReveal immediate delay={0.08}>
                  <p className="font-serif text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                    <span className="italic text-terracotta">rooted</span> in
                    community.
                  </p>
                </ClipReveal>
              </div>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
                “{siteData.organisation.tagline}” — Service club of Chaitanya
                Bharathi Institute of Technology, Hyderabad, advancing the UN
                Sustainable Development Goals.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <MagneticLink
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-canvas transition-colors hover:bg-terracotta-dark"
                >
                  Explore 43 Projects
                  <ArrowRight className="h-4 w-4" />
                </MagneticLink>
                <MagneticLink
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-canvas"
                >
                  Contact Us
                </MagneticLink>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-border pt-5">
                <div>
                  <p className="font-mono text-3xl font-medium text-ink">
                    <AnimatedCounter value={43} />
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Charitable Drives
                  </p>
                </div>
                <div>
                  <p className="font-mono text-3xl font-medium text-terracotta">
                    <AnimatedCounter value={370} suffix="+" />
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    VOH Voices
                  </p>
                </div>
                <div>
                  <p className="font-mono text-3xl font-medium text-sage">
                    <AnimatedCounter value={6} />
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

      {/* 2. KINETIC MARQUEE */}
      <KineticMarquee items={marqueeItems} />

      {/* 3. INTERACTIVE INITIATIVES EXPLORER */}
      <InteractiveInitiativesSection
        departments={siteData.departments}
        events={events}
        leads={siteData.leadership.AY_2026_27.departmentLeads}
      />

      {/* 4. VOICE OF HYDERABAD — ALIGNED BENTO SHOWCASE */}
      <section className="border-b border-border bg-ink py-24 text-canvas">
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

                <div className="mt-8 grid grid-cols-3 gap-6 border-y border-stone-800 py-6">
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
                      State &amp; National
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

              <div className="grid grid-cols-2 gap-5 lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
                  <img
                    src="/images/events/voice-of-hyderabad-25-202425-1.png"
                    alt="Voice of Hyderabad poster and stage"
                    className="h-80 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
                  <img
                    src="/images/events/voice-of-hyderabad-25-202425-2.png"
                    alt="Voice of Hyderabad performance"
                    className="h-80 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 5. PURPOSE & 6 CORE OBJECTIVES */}
      <section className="border-b border-border bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              <div className="mt-6 rounded-2xl border border-border bg-canvas p-6 text-xs text-ink-muted">
                <p className="font-mono uppercase tracking-wider text-sage">
                  Faculty Coordinators
                </p>
                <ul className="mt-3 space-y-2 text-ink">
                  {siteData.facultyCoordinators.map((fc) => (
                    <li key={fc.email}>
                      <strong>{fc.name}</strong> · Dept. of {fc.department}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8">
              <blockquote className="rounded-2xl border border-border bg-canvas p-8 font-serif text-2xl leading-relaxed text-ink">
                “{siteData.introduction.aim}”
              </blockquote>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {siteData.introduction.objectives.map((obj, idx) => (
                  <FadeIn key={obj.id} delay={idx * 0.04}>
                    <div className="flex h-full flex-col rounded-2xl border border-border bg-canvas p-5">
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
        </div>
      </section>

      {/* 6. HOVER-PREVIEW FIELD INDEX */}
      <section className="border-b border-border bg-canvas py-24">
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
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
            >
              Browse all 43 projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <HoverPreviewProjectIndex items={indexEvents} />
        </div>
      </section>

      {/* 7. LIVE PHOTO STREAM & COMMUNITY CONNECT */}
      <section className="bg-surface py-24">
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

        <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-canvas p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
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
                <div className="mt-5 flex flex-wrap gap-2">
                  {siteData.organisation.instagramHighlights?.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-ink"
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
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-canvas hover:bg-terracotta"
                >
                  Follow on Instagram <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={siteData.organisation.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-ink hover:border-ink"
                >
                  Linktree <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-border bg-ink p-8 text-canvas">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
                  Collaborate With Us
                </p>
                <h3 className="mt-3 font-serif text-3xl text-white">
                  Partner with Chaitanya Spandana or sponsor a community drive.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-300">
                  We welcome alumni, NGOs, schools, and community sponsors to
                  collaborate on education, environmental sustainability, and
                  rural welfare programmes.
                </p>
              </div>
              <div className="mt-8">
                <MagneticLink
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-xs font-semibold text-canvas hover:bg-terracotta-dark"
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
