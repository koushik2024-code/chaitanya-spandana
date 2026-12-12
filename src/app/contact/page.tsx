import { siteData } from "@/lib/data";
import { IntakeFormClient } from "@/components/IntakeFormClient";
import { Metadata } from "next";
import { Mail, MapPin, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach Chaitanya Spandana at CBIT Hyderabad or connect with our Faculty Coordinators.",
};

export default function ContactPage() {
  const { organisation, facultyCoordinators } = siteData;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-sage">
          CBIT Hyderabad
        </p>
        <h1 className="mt-3 font-serif text-5xl text-ink sm:text-6xl">
          Contact Us
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink-muted">
          Have a question about our initiatives, sponsorships, or community
          partnerships? Reach out directly or send a message below.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-serif text-2xl text-ink">Official Channels</h2>
            <div className="mt-4 space-y-3 text-sm text-ink-muted">
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-terracotta" />
                <a
                  href={`mailto:${organisation.email}`}
                  className="text-ink hover:text-terracotta"
                >
                  {organisation.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-terracotta" />
                <a
                  href={`https://${organisation.institutionWebsite}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink hover:text-terracotta"
                >
                  {organisation.institutionWebsite}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-terracotta" />
                <a
                  href={organisation.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink hover:text-terracotta"
                >
                  Instagram ({organisation.instagramHandle})
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-terracotta" />
                <a
                  href={organisation.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink hover:text-terracotta"
                >
                  linktr.ee/chaitanyaspandana
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>{organisation.institution}</span>
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-serif text-2xl text-ink">
              Faculty Coordinators
            </h2>
            <div className="mt-4 space-y-4 text-sm">
              {facultyCoordinators.map((fc) => (
                <div
                  key={fc.email}
                  className="border-b border-border pb-3 last:border-none last:pb-0"
                >
                  <p className="font-semibold text-ink">{fc.name}</p>
                  <p className="text-xs text-ink-muted">
                    Department of {fc.department}
                  </p>
                  <p className="mt-1 font-mono text-xs text-terracotta">
                    {fc.email}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <IntakeFormClient defaultRole="contact" />
        </div>
      </div>
    </div>
  );
}
