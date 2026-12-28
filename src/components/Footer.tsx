import Link from "next/link";
import { siteData } from "@/lib/data";
import { Mail, Globe, MapPin, ArrowUpRight } from "lucide-react";

export function Footer() {
  const { organisation, facultyCoordinators } = siteData;
  return (
    <footer className="border-t border-border bg-[#071329] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/images/chaitanya-spandana-logo.jpg"
                alt="Chaitanya Spandana Logo"
                className="h-12 w-12 rounded-full bg-white object-contain p-0.5"
              />
              <div>
                <h2 className="font-serif text-2xl text-canvas">
                  {organisation.name}
                </h2>
                <p className="font-mono text-xs text-stone-400">
                  {organisation.institution}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-stone-300">
              Service-oriented student club of CBIT, Hyderabad, established on{" "}
              {organisation.establishedDate}. Working across six core domains
              inspired by the United Nations Sustainable Development Goals.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs text-stone-300">
              <a
                href={`mailto:${organisation.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-terracotta" />
                {organisation.email}
              </a>
              <a
                href={`https://${organisation.institutionWebsite}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Globe className="h-3.5 w-3.5 text-terracotta" />
                {organisation.institutionWebsite}
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={organisation.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                {organisation.instagramHandle}
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={organisation.linktreeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                Linktree
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-terracotta" />
                {organisation.location}
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-stone-400">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-300">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/initiatives" className="hover:text-white">
                  Our Initiatives
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white">
                  Projects & Reports (43)
                </Link>
              </li>
              <li>
                <Link href="/impact" className="hover:text-white">
                  Our Impact
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white">
                  Events & Calendar
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-white">
                  Governance & Team
                </Link>
              </li>
              <li>
                <Link href="/voice-of-hyderabad" className="hover:text-white">
                  Voice of Hyderabad
                </Link>
              </li>
              <li>
                <Link href="/surveys" className="hover:text-white">
                  Community Surveys
                </Link>
              </li>
              <li>
                <Link href="/recruitment" className="hover:text-white">
                  Recruitment
                </Link>
              </li>
              <li>
                <Link href="/alumni" className="hover:text-white">
                  Alumni Network
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white">
                  Staff &amp; Member Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-stone-400">
              Faculty Coordinators
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-stone-300">
              {facultyCoordinators.map((fc) => (
                <li key={fc.email}>
                  <p className="font-medium text-white">{fc.name}</p>
                  <p className="text-xs text-stone-400">
                    Dept. of {fc.department}
                  </p>
                  <a
                    href={`mailto:${fc.email}`}
                    className="text-xs text-terracotta hover:underline"
                  >
                    {fc.email}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-terracotta px-4 py-2 text-xs font-medium text-canvas hover:bg-terracotta-dark"
              >
                Contact Coordinators
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-stone-800 pt-8 text-xs text-stone-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Chaitanya Spandana, CBIT Hyderabad. All
            rights reserved.
          </p>
          <p className="font-mono">
            43 Charitable Events · 31 Full Reports · UN SDG Aligned
          </p>
        </div>
      </div>
    </footer>
  );
}
