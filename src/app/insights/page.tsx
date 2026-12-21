import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { INSIGHTS } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical engineering notes from the way Harborline structures API contracts, latency targets, and scope boundaries.",
};

export default function InsightsOverviewPage() {
  return (
    <div className="bg-editorial-grid">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Insights" }]}
        />

        <div className="max-w-3xl border-b border-stone pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
            Editorial notes
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Practical notes from the way we would run the work.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-secondary">
            Notes on API contracts, test targets, and keeping specialist
            capabilities inside a named scope boundary.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {INSIGHTS.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded-3xl border border-stone bg-surface p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-stone bg-cream px-3 py-1 font-mono text-[11px] text-ink-secondary">
                    {article.tag}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {article.readingNote}
                  </span>
                </div>

                <h2 className="mt-5 font-editorial text-3xl font-medium text-ink">
                  <Link
                    href={article.href}
                    className="transition-colors hover:text-terracotta"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-4 font-editorial text-lg italic leading-relaxed text-ink">
                  &ldquo;{article.openingStatement}&rdquo;
                </p>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {article.summary}
                </p>
              </div>

              <div className="mt-8 border-t border-stone pt-5">
                <Link
                  href={article.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:underline"
                >
                  Read full note
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
