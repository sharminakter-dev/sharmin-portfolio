import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="section-eyebrow">404</p>
      <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">
        This page doesn't exist
      </h1>
      <p className="max-w-sm text-sm text-[var(--muted)]">
        The page you're looking for may have been moved or removed.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-full bg-pulse px-6 py-3 text-sm font-semibold text-[#12161B]"
      >
        Back to home
      </Link>
    </main>
  );
}
