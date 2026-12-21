import type { Metadata } from "next";
import React from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact — Discuss a build",
  description:
    "Tell us what you want built, what already exists, and whether any blockchain or Web3 work is actually in scope.",
};

export default function ContactPage() {
  return (
    <div className="bg-editorial-grid">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
              Start a conversation
            </p>
            <h1 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              Discuss a build.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
              Tell us what you want built, what already exists, and whether any
              blockchain or Web3 work is actually in scope.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-stone bg-parchment/75 p-6 text-sm leading-relaxed text-ink-secondary">
              <p className="font-semibold text-ink">
                Before you draft a note:
              </p>
              <ul className="space-y-2">
                <li>
                  &bull; Do not send credentials, secrets, or customer data
                  through this form.
                </li>
                <li>
                  &bull; A first note is not a free audit, and this site does
                  not promise a proposal on a fixed clock.
                </li>
                <li>
                  &bull; Once the fields pass local validation, you can open
                  your drafted note in your own email client via{" "}
                  <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">
                    mailto:
                  </code>
                  .
                </li>
              </ul>
            </div>

            <div className="mt-6 rounded-2xl border border-stone bg-surface p-6 text-xs leading-relaxed text-ink-muted">
              <p className="font-semibold text-ink">
                {SITE_CONFIG.legalOperator}
              </p>
              <p className="mt-1">{SITE_CONFIG.addressLines.join(", ")}</p>
              <p className="mt-1">{SITE_CONFIG.addressNote}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
