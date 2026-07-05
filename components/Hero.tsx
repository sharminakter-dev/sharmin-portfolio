import Image from "next/image";
import { personal, socialLinks } from "@/data/personal";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-content px-6 pb-20 pt-14 md:pt-20"
    >
      <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div className="relative">
          <svg
            viewBox="0 0 600 60"
            className="absolute -top-10 left-0 w-[92%] opacity-70 md:-top-14"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points="0,30 180,30 200,10 220,50 240,30 600,30"
              fill="none"
              stroke="#FFB454"
              strokeWidth="2"
              strokeDasharray="1000"
              strokeDashoffset="1000"
              className="animate-pulseline"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <p className="section-eyebrow mb-4">{personal.location}</p>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
            {personal.name}
          </h1>
          <p className="mt-3 font-display text-xl font-medium text-signal sm:text-2xl">
            {personal.designation}
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {personal.tagline}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
            {personal.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-pulse px-6 py-3 text-sm font-semibold text-[#12161B] transition-transform hover:scale-[1.03]"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-pulse"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5Z" />
              </svg>
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
              </svg>
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Send email"
              className="text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
                <path d="m3.5 6 8.5 6.5L20.5 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[340px]">
          <div className="absolute -inset-3 rounded-[2rem] border border-[var(--line)]" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)]">
            <Image
              src={personal.photo}
              alt={`Portrait of ${personal.name}`}
              width={680}
              height={680}
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
