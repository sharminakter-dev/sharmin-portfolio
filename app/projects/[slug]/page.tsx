import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.shortDescription,
    openGraph: {
      title: project.name,
      description: project.shortDescription,
      images: [{ url: project.image }],
    },
  };
}

export default function ProjectDetail({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  if (project.isDemo) {
    return (
      <>
        <Navbar />
        <main className="mx-auto flex max-w-content flex-col items-center px-6 py-24 text-center">
          <Link
            href="/#projects"
            className="self-start text-sm font-medium text-signal transition-colors hover:text-[var(--ink)]"
          >
            ← Back to projects
          </Link>

          <div className="mt-16 flex flex-col items-center">
            <span className="mb-4 rounded-full border border-[var(--line)] px-3 py-1 text-xs font-semibold text-[var(--muted)]">
              Demo Project
            </span>
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--line)]">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="var(--muted)" strokeWidth="1.6" />
                <path d="M12 7v5l3 2" stroke="var(--muted)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              Coming soon
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--muted)]">
              This slot is reserved for a real, upcoming project. There's
              nothing to show here yet — check back once it's built and
              deployed.
            </p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-content px-6 py-14">
        <Link
          href="/#projects"
          className="text-sm font-medium text-signal transition-colors hover:text-[var(--ink)]"
        >
          ← Back to projects
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
            {project.name}
          </h1>
        </div>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--line)]">
          <Image
            src={project.image}
            alt={`${project.name} hero image`}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.techStack.map((t) => (
            <span
              key={t}
              className="rounded-full bg-[var(--surface)] border border-[var(--line)] px-3 py-1 font-mono text-xs text-[var(--muted)]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-10">
            <div>
              <h2 className="section-eyebrow mb-3">Overview</h2>
              <p className="text-[15px] leading-relaxed text-[var(--muted)]">
                {project.detailedDescription}
              </p>
            </div>

            <div>
              <h2 className="section-eyebrow mb-3">Key features</h2>
              <ul className="space-y-2">
                {project.keyFeatures.map((f) => (
                  <li
                    key={f}
                    className="flex gap-3 text-[15px] leading-relaxed text-[var(--muted)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pulse" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="section-eyebrow mb-3">Challenges</h2>
              <p className="text-[15px] leading-relaxed text-[var(--muted)]">
                {project.challenges}
              </p>
            </div>

            <div>
              <h2 className="section-eyebrow mb-3">Future improvements</h2>
              <p className="text-[15px] leading-relaxed text-[var(--muted)]">
                {project.futureImprovements}
              </p>
            </div>
          </div>

          <aside className="h-fit space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <h2 className="section-eyebrow mb-1">Links</h2>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full bg-pulse px-5 py-2.5 text-center text-sm font-semibold text-[#12161B]"
              >
                View live demo
              </a>
            ) : (
              <p className="text-sm text-[var(--muted)]">
                No live demo available yet.
              </p>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full border border-[var(--line)] px-5 py-2.5 text-center text-sm font-semibold text-[var(--ink)]"
              >
                View source on GitHub
              </a>
            ) : (
              <p className="text-sm text-[var(--muted)]">
                No repository linked yet.
              </p>
            )}
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
