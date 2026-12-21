import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getInsightBySlug, INSIGHTS } from "@/data/insights";

export function generateStaticParams() {
  return INSIGHTS.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    return { title: "Insights" };
  }
  return {
    title: article.title,
    description: article.openingStatement,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    notFound();
  }

  const related = getInsightBySlug(article.relatedSlug);

  return (
    <div className="bg-editorial-grid">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Insights", href: "/insights/" },
            { label: article.title },
          ]}
        />

        <article className="rounded-3xl border border-stone bg-surface p-7 sm:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-stone bg-cream px-3 py-1 font-mono text-[11px] text-ink-secondary">
              {article.tag}
            </span>
            <span className="font-mono text-xs text-ink-muted">
              {article.readingNote}
            </span>
          </div>

          <h1 className="mt-5 font-editorial text-3xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-6 border-l-2 border-terracotta pl-5 font-editorial text-xl leading-relaxed text-ink sm:text-2xl">
            {article.openingStatement}
          </p>

          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-[1.75] text-ink-secondary">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Key takeaways */}
          <div className="mt-12 rounded-2xl border border-stone bg-parchment/75 p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
              Summary points
            </p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink sm:text-base">
              {article.keyTakeaways.map((point) => (
                <li key={point}>&bull; {point}</li>
              ))}
            </ul>
          </div>
        </article>

        {/* Related Article & CTA */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {related && (
            <Link
              href={related.href}
              className="group flex flex-col justify-between rounded-2xl border border-stone bg-surface p-6 transition-colors hover:border-ink/30"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Related note
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-medium text-ink group-hover:text-terracotta">
                  {related.title}
                </h3>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta">
                Read note
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          )}

          <div className="flex flex-col justify-between rounded-2xl border border-espresso-border bg-espresso p-6 text-[#F7F3EC]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-amber-label">
                Next step
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-medium text-white">
                Discuss a build
              </h3>
              <p className="mt-2 text-sm text-[#B7ADA2]">
                Tell us what you want built, what already exists, and whether
                any blockchain or Web3 work is actually in scope.
              </p>
            </div>
            <div className="mt-5">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white hover:bg-terracotta-hover"
              >
                Discuss a build
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
