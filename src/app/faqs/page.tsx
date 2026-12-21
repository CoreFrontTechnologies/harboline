import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion } from "@/components/FAQAccordion";
import { GLOBAL_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about Harborline's software, mobile, cloud, and labeled Web3 engineering capabilities, limits, and legal entity.",
};

export default function FAQsPage() {
  return (
    <div className="bg-editorial-grid">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
        />

        <div className="border-b border-stone pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
            Questions &amp; boundaries
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Frequently asked questions.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Direct answers about what Harborline offers, what it does not
            promise, and how to begin a build conversation.
          </p>
        </div>

        <div className="mt-10">
          <FAQAccordion items={GLOBAL_FAQS} includeSchema />
        </div>

        <div className="mt-12 rounded-3xl border border-stone bg-surface p-8 text-center">
          <h2 className="font-editorial text-2xl font-medium text-ink">
            Ready to outline a project?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-ink-secondary">
            Use the contact page to check your draft note before sending it via
            your own email client.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact/"
              className="rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-white hover:bg-terracotta-hover"
            >
              Discuss a build
            </Link>
            <Link
              href="/services/"
              className="rounded-full border border-stone-strong bg-cream px-6 py-2.5 text-sm font-medium text-ink hover:bg-parchment"
            >
              View services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
