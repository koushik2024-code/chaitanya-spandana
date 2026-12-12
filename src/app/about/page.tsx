import { siteData } from "@/lib/data";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "History, aim, six core objectives, and faculty mentorship of Chaitanya Spandana at CBIT, Hyderabad.",
};

export default function AboutPage() {
  const { organisation, introduction, facultyCoordinators, selfAssessment } =
    siteData;

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Established {organisation.establishedDate}
        </p>
        <h1 className="mt-3 font-serif text-5xl text-ink sm:text-6xl">
          About Chaitanya Spandana
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-muted">
          {introduction.summary}
        </p>
      </div>

      <div className="mt-14 grid gap-6 rounded-2xl border border-border bg-surface p-8 md:grid-cols-4">
        <div>
          <p className="font-mono text-xs uppercase text-ink-muted">Category</p>
          <p className="mt-1 font-serif text-2xl text-ink">
            {organisation.category}
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase text-ink-muted">
            Established
          </p>
          <p className="mt-1 font-serif text-2xl text-ink">
            {organisation.establishedDate}
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase text-ink-muted">Status</p>
          <p className="mt-1 font-serif text-2xl text-sage">
            {organisation.status}
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase text-ink-muted">
            Self-Sustainable
          </p>
          <p className="mt-1 font-serif text-2xl text-ink">
            {selfAssessment.selfSustainable ? "Yes" : "No"}
          </p>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="font-serif text-3xl text-ink">Aim & Core Objectives</h2>
        <p className="mt-4 rounded-xl border border-border bg-surface-elevated p-6 font-serif text-2xl text-ink">
          “{introduction.aim}”
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {introduction.objectives.map((obj) => (
            <div
              key={obj.id}
              className="rounded-2xl border border-border bg-surface-elevated p-6"
            >
              <span className="font-mono text-xs text-terracotta">
                OBJECTIVE 0{obj.id}
              </span>
              <h3 className="mt-2 font-serif text-2xl text-ink">{obj.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {obj.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-8">
          <h2 className="font-serif text-3xl text-ink">Faculty Mentorship</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Faculty coordinators review and approve the annual activity
            calendar, ensure alignment with institutional values and UN SDGs,
            facilitate NGO and community collaborations, and mentor incoming
            student leaders.
          </p>
          <div className="mt-6 space-y-4">
            {facultyCoordinators.map((fc) => (
              <div
                key={fc.email}
                className="rounded-xl border border-border bg-canvas p-4"
              >
                <p className="font-semibold text-ink">{fc.name}</p>
                <p className="text-xs text-ink-muted">
                  Department of {fc.department} · CBIT Hyderabad
                </p>
                <p className="mt-1 font-mono text-xs text-terracotta">
                  {fc.email}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-8">
          <h2 className="font-serif text-3xl text-ink">
            Club Self-Assessment
          </h2>
          <div className="mt-6 space-y-5 text-sm">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-sage">
                Strengths
              </h3>
              <p className="mt-1.5 leading-relaxed text-ink-muted">
                {selfAssessment.strengths}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-terracotta">
                Areas for Growth
              </h3>
              <p className="mt-1.5 leading-relaxed text-ink-muted">
                {selfAssessment.gaps}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
