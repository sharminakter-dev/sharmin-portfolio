import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] transition-colors hover:border-pulse">
      <div className="relative aspect-[8/5] w-full overflow-hidden border-b border-[var(--line)]">
        <Image
          src={project.image}
          alt={`${project.name} preview`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {project.isDemo && (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--base)]/90 px-3 py-1 text-xs font-semibold text-[var(--muted)] backdrop-blur">
            Demo Project
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((t) => (
            <span
              key={t}
              className="rounded-full bg-[var(--base)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-4 pt-1">
          <Link
            href={`/projects/${project.slug}`}
            className="text-sm font-semibold text-signal transition-colors hover:text-[var(--ink)]"
          >
            {project.isDemo ? "Coming soon →" : "View details →"}
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              Live demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
