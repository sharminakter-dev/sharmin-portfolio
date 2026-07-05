import { personal } from "@/data/personal";

export default function About() {
  const paragraphs = personal.about.split("\n\n");

  return (
    <section id="about" className="mx-auto max-w-content px-6 py-20">
      <p className="section-eyebrow mb-3">About</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
        A closer look
      </h2>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1fr]">
        <div className="space-y-5">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-[15px] leading-relaxed text-[var(--muted)]">
              {p}
            </p>
          ))}
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <p className="section-eyebrow mb-2">Beyond the code</p>
            <p className="text-[15px] leading-relaxed text-[var(--muted)]">
              {personal.interests}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <p className="section-eyebrow mb-2">Based in</p>
            <p className="text-[15px] font-medium text-[var(--ink)]">
              {personal.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
