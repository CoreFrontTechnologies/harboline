"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Mail } from "lucide-react";

interface FormErrors {
  name?: string;
  email?: string;
  organisation?: string;
  need?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [need, setNeed] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [checked, setChecked] = useState(false);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address format.";
    }
    if (!organisation.trim()) {
      nextErrors.organisation = "Please enter your organisation name.";
    }
    if (!need.trim() || need.trim().length < 15) {
      nextErrors.need =
        "Please describe what you need built, what already exists, and whether blockchain or Web3 work is in scope (at least 15 characters).";
    }
    return nextErrors;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setChecked(Object.keys(validationErrors).length === 0);
  }

  function buildMailtoHref(): string {
    const subject = encodeURIComponent(
      `Harborline build enquiry — ${organisation.trim() || "Project note"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Work email: ${email.trim()}`,
        `Organisation: ${organisation.trim()}`,
        "",
        "What we need:",
        need.trim(),
      ].join("\n")
    );
    // Uses mailto: without inventing an unconfirmed Harborline inbox address.
    return `mailto:?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-stone bg-surface p-6 shadow-sm sm:p-8"
    >
      {/* Critical form limitation notice */}
      <div
        role="note"
        className="mb-6 rounded-2xl border border-terracotta/25 bg-terracotta-soft p-4 text-sm leading-relaxed text-ink"
      >
        <p className="font-semibold text-terracotta">Form limitation notice</p>
        <p className="mt-1 text-ink-secondary">
          This form does not send email. Submitting it only checks that the fields
          are filled in. Nothing is delivered to an inbox.
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-ink"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setChecked(false);
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-stone-strong bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-terracotta focus:bg-surface focus:outline-none"
            placeholder="Your full name"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-terracotta"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-ink"
          >
            Work email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setChecked(false);
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-stone-strong bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-terracotta focus:bg-surface focus:outline-none"
            placeholder="you@company.example"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-terracotta"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-organisation"
            className="block text-sm font-semibold text-ink"
          >
            Organisation
          </label>
          <input
            id="contact-organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            required
            value={organisation}
            onChange={(e) => {
              setOrganisation(e.target.value);
              setChecked(false);
            }}
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={
              errors.organisation ? "contact-organisation-error" : undefined
            }
            className="mt-1.5 w-full rounded-xl border border-stone-strong bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-terracotta focus:bg-surface focus:outline-none"
            placeholder="Company or team name"
          />
          {errors.organisation && (
            <p
              id="contact-organisation-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-terracotta"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.organisation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-need"
            className="block text-sm font-semibold text-ink"
          >
            What do you need?
          </label>
          <p className="mt-1 text-xs text-ink-muted">
            Describe the product or software you want built, what already exists,
            the workflow or problem, which platforms are involved, whether you need
            discovery, engineering, or both, and whether blockchain or Web3 work is
            actually required.
          </p>
          <textarea
            id="contact-need"
            name="need"
            rows={5}
            required
            value={need}
            onChange={(e) => {
              setNeed(e.target.value);
              setChecked(false);
            }}
            aria-invalid={Boolean(errors.need)}
            aria-describedby={errors.need ? "contact-need-error" : undefined}
            className="mt-2 w-full rounded-xl border border-stone-strong bg-cream px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-terracotta focus:bg-surface focus:outline-none"
            placeholder="Outline the workflow, existing systems, target platforms (web, API, iOS/Android, cloud), and whether any Web3 slice is in scope..."
          />
          {errors.need && (
            <p
              id="contact-need-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-terracotta"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.need}
            </p>
          )}
        </div>
      </div>

      <p className="mt-5 text-xs font-medium text-ink-secondary">
        Do not send credentials, secrets, or customer data through this form.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
        >
          Check message
        </button>

        {checked && (
          <a
            href={buildMailtoHref()}
            className="inline-flex items-center gap-2 rounded-full border border-stone-strong bg-cream px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-parchment"
          >
            <Mail className="h-4 w-4 text-terracotta" />
            Open in email client (mailto)
          </a>
        )}
      </div>

      {checked && (
        <div
          role="status"
          className="mt-5 rounded-2xl border border-stone bg-parchment/80 p-4 text-sm text-ink"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
            <div>
              <p className="font-semibold">
                Fields checked in your browser — nothing was sent.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                All required fields are filled in. Because this static site is not
                connected to a Harborline inbox yet, nothing has been transmitted or
                received. You can use the{" "}
                <span className="font-medium text-ink">
                  Open in email client (mailto)
                </span>{" "}
                button above to copy your drafted note into your own mail app once
                you have a confirmed recipient address.
              </p>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
