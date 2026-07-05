import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-content px-6 py-20">
      <p className="section-eyebrow mb-3">Skills</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
        Tools I build with
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat) => (
          <div
            key={cat.category}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"
          >
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">
              {cat.category}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--base)] px-3 py-1.5 text-sm font-medium text-[var(--ink)]"
                >
                  <img
                    src={`https://cdn.simpleicons.org/${skill.icon}/${skill.color}`}
                    alt=""
                    width={16}
                    height={16}
                    loading="lazy"
                  />
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
