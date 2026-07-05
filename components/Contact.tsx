"use client";

import { FormEvent, useState } from "react";
import { personal } from "@/data/personal";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(form: HTMLFormElement) {
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const nextErrors: Record<string, string> = {};

    if (!name) nextErrors.name = "Please enter your name.";
    if (!email) nextErrors.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = "Please enter a valid email address.";
    if (!message) nextErrors.message = "Please enter a message.";
    else if (message.length < 10)
      nextErrors.message = "Message should be at least 10 characters.";

    return nextErrors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    // NOTE: no backend is wired up yet. This simulates submission so the
    // UI/UX is complete; swap this block for a real API call or form
    // service (e.g. Formspree, Resend, a custom API route) when ready.
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-content px-6 py-20">
      <p className="section-eyebrow mb-3">Contact</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
        Let's build something
      </h2>
      <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[var(--muted)]">
        Have a role, project, or idea in mind? I'd love to hear from you.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <a
            href={`mailto:${personal.email}`}
            className="block rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors hover:border-pulse"
          >
            <p className="section-eyebrow mb-1">Email</p>
            <p className="text-sm font-medium text-[var(--ink)]">
              {personal.email}
            </p>
          </a>
          <a
            href={`tel:${personal.phone}`}
            className="block rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors hover:border-pulse"
          >
            <p className="section-eyebrow mb-1">Phone</p>
            <p className="text-sm font-medium text-[var(--ink)]">
              {personal.phone}
            </p>
          </a>
          <a
            href={`https://wa.me/${personal.whatsapp.replace(/[^\d]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors hover:border-pulse"
          >
            <p className="section-eyebrow mb-1">WhatsApp</p>
            <p className="text-sm font-medium text-[var(--ink)]">
              {personal.whatsapp}
            </p>
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"
        >
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--base)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-pulse"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-1 text-xs text-red-500">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--base)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-pulse"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="mt-1 text-xs text-red-500">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full resize-none rounded-lg border border-[var(--line)] bg-[var(--base)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-pulse"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && (
              <p id="message-error" className="mt-1 text-xs text-red-500">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-full bg-pulse px-6 py-3 text-sm font-semibold text-[#12161B] transition-transform hover:scale-[1.01] disabled:opacity-60"
          >
            {status === "loading" ? "Sending…" : "Send message"}
          </button>

          {status === "success" && (
            <p role="status" className="text-sm font-medium text-signal">
              Thanks for reaching out — this form isn't wired to a backend
              yet, so please also reach me directly at {personal.email}.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-sm font-medium text-red-500">
              Something went wrong. Please try again or email me directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
