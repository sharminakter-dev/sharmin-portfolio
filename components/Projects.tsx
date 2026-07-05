"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const [query, setQuery] = useState("");
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const allTech = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.techStack.forEach((t) => set.add(t)));
    return Array.from(set);
  }, []);

  const filtered = projects.filter((p) => {
    const matchesQuery =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(query.toLowerCase());
    const matchesTech = activeTech ? p.techStack.includes(activeTech) : true;
    return matchesQuery && matchesTech;
  });

  return (
    <section id="projects" className="mx-auto max-w-content px-6 py-20">
      <p className="section-eyebrow mb-3">Projects</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
        Selected work
      </h2>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects…"
          aria-label="Search projects"
          className="w-full max-w-xs rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-pulse"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTech(null)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTech === null
                ? "border-pulse text-[var(--ink)]"
                : "border-[var(--line)] text-[var(--muted)]"
            }`}
          >
            All
          </button>
          {allTech.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTech(t)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTech === t
                  ? "border-pulse text-[var(--ink)]"
                  : "border-[var(--line)] text-[var(--muted)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 text-sm text-[var(--muted)]">
          No projects match that search yet — try a different keyword or
          filter.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
