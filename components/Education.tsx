import { education } from "@/data/education";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-content px-6 py-20">
      <p className="section-eyebrow mb-3">Education</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
        Academic background
      </h2>

      <div className="mt-10 space-y-4">
        {education.map((entry) => (
          <div
            key={entry.degree}
            className="flex flex-col gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:flex-row sm:items-start sm:justify-between"
          >
            <div>
              <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
                {entry.degree}
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {entry.institution} · {entry.location}
              </p>
            </div>
            <span className="whitespace-nowrap rounded-full border border-[var(--line)] px-3 py-1 text-xs font-medium text-signal">
              {entry.period}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
