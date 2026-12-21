import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Harborline",
  description:
    "Harborline is the software, mobile, cloud, and digital engineering practice operated as a brand of Nxtfluencez LLC.",
};

export default function AboutPage() {
  return (
    <div className="bg-editorial-grid">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "About" }]}
        />

        <div className="border-b border-stone pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
            Practice overview
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            About Harborline.
          </h1>
        </div>

        <div className="mt-10 space-y-8">
          <section className="rounded-3xl border border-stone bg-surface p-7 sm:p-9">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              What the practice covers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              Harborline is the software, mobile, cloud, and digital engineering
              practice described on this site. The services are product
              discovery and technical planning, web application engineering,
              APIs and integrations, mobile apps, and cloud, DevOps, and
              operations. Blockchain and Web3 engineering is a labeled
              capability for sites, documentation hubs, and integration tooling,
              and it is only offered when the engagement includes that work.
            </p>
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-stone bg-parchment/75 p-7">
              <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
                What this site does not claim
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                This website does not claim a founding year, a headcount, a
                client roster, a certification, an uptime commitment, or a
                community-marketing practice. Mobile store ranking is not
                guaranteed.
              </p>
            </div>

            <div className="rounded-2xl border border-stone bg-surface p-7">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Domain &amp; example figures
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                A public domain for Harborline has not been confirmed. Figures
                on the work page are a baseline and a target in a controlled
                fictional test, not a delivered client outcome.
              </p>
            </div>
          </section>

          <section className="rounded-3xl border border-espresso-border bg-espresso p-7 text-[#F7F3EC] sm:p-9">
            <p className="font-mono text-xs uppercase tracking-wider text-amber-label">
              Legal operator &amp; registered address
            </p>
            <h2 className="mt-3 font-editorial text-2xl font-medium text-white">
              {SITE_CONFIG.legalOperator}
            </h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#9A8F84]">
                  Company address
                </p>
                <address className="mt-2 not-italic text-sm leading-relaxed text-[#E7E0D7]">
                  {SITE_CONFIG.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <div className="flex items-end">
                <p className="text-sm leading-relaxed text-[#B7ADA2]">
                  This address is published as the company address supplied for
                  the site. It is not described as a place to visit.
                </p>
              </div>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone bg-surface p-6">
            <p className="text-sm font-medium text-ink">
              Want to review the six engineering capabilities or draft a build
              note?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services/"
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-strong bg-cream px-5 py-2 text-sm font-medium text-ink hover:bg-parchment"
              >
                Explore services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact/"
                className="rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-white hover:bg-terracotta-hover"
              >
                Discuss a build
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
