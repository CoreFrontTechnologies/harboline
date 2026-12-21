import type { Metadata } from "next";
import React from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy and legal notice",
  description:
    "Describes the Harborline website as built today: static files, no account, no payment, no analytics, and local-only contact form validation.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-editorial-grid">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Privacy and legal notice" },
          ]}
        />

        <div className="border-b border-stone pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
            Site notice
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Privacy and legal notice.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            This page describes the Harborline website as it is built today. It
            is not a complete privacy policy or a set of commercial terms, and it
            should be reviewed by counsel before the site is treated as the
            company&apos;s legal notice.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          <section className="rounded-2xl border border-stone bg-surface p-7">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              What this website does
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              The pages are static files. There is no account, no payment, and
              no analytics or advertising tag in this build. The contact form
              does not transmit what you type. It checks the fields in your
              browser and then tells you that nothing was sent. If you choose to
              click the optional mailto link after checking your fields, your
              device&apos;s own email application handles the draft locally.
            </p>
          </section>

          <section className="rounded-2xl border border-stone bg-surface p-7">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              What is not published here
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Refund rules, fees, response-time promises, and contract terms are
              not stated on this website. Any engagement would need its own
              written agreement.
            </p>
          </section>

          <section className="rounded-2xl border border-espresso-border bg-espresso p-7 text-[#F7F3EC]">
            <h2 className="font-editorial text-2xl font-medium text-white">
              Legal operator
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#E7E0D7]">
              {SITE_CONFIG.legalOperator}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#B7ADA2]">
              8 The Green, STE A, Dover, DE 19901, United States. This is the
              company address supplied for the site, not a visitor office.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
