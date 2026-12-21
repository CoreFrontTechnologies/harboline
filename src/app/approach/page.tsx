import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Our approach",
  description:
    "Discovery states the job and the non-goals. Engineering stays inside that writing. Blockchain and Web3 work is scheduled only when the engagement includes it.",
};

const STAGES = [
  {
    number: "01",
    title: "Frame the job",
    summary:
      "Write the user, the workflow, and the non-goals before choosing how to build.",
    artifacts: [
      "User",
      "Workflow",
      "Business objective",
      "Existing systems",
      "Constraints",
      "Non-goals",
    ],
  },
  {
    number: "02",
    title: "Plan the slice",
    summary:
      "Architecture, contracts, tests, and release checks cover the work that is actually in scope.",
    artifacts: [
      "Architecture",
      "Interfaces",
      "API contracts",
      "Acceptance criteria",
      "Test plan",
      "Release checks",
    ],
  },
  {
    number: "03",
    title: "Build what was accepted",
    summary:
      "Implementation stays inside that writing. Web3 work proceeds only when the engagement includes it.",
    artifacts: [
      "Agreed implementation",
      "Development",
      "Review",
      "Testing",
      "Accepted changes",
    ],
  },
  {
    number: "04",
    title: "Hand over the operating picture",
    summary:
      "Deployment notes, tests, and monitoring checks name an owner. A figure in a test plan stays a target.",
    artifacts: [
      "Deployment notes",
      "Test results",
      "Monitoring checklist",
      "Known limitations",
      "Ownership",
    ],
  },
];

const PRINCIPLES = [
  {
    title: "Scope is written",
    description:
      "The engagement names the systems and the artifacts. Ideas past that boundary go on a later list.",
  },
  {
    title: "Web3 stays labelled",
    description:
      "Blockchain and Web3 engineering stays a named option with a narrow scope, and it is absent unless the engagement includes it.",
  },
  {
    title: "Targets stay targets",
    description:
      "A latency figure in a test plan is a target for that test. Publishing it requires the method and the export, which this site does not have.",
  },
];

export default function ApproachPage() {
  return (
    <div className="bg-editorial-grid">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Our approach" }]}
        />

        <div className="max-w-3xl border-b border-stone pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
            Engineering method
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Our approach.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-secondary">
            Discovery states the job and the non-goals. Engineering stays
            inside that writing. Blockchain and Web3 work is scheduled only when
            the engagement includes it.
          </p>
        </div>

        {/* 4 Stages */}
        <div className="mt-12 space-y-6">
          {STAGES.map((stage) => (
            <section
              key={stage.number}
              className="rounded-3xl border border-stone bg-surface p-7 sm:p-9"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <span className="inline-flex rounded-full border border-stone bg-cream px-3 py-1 font-mono text-xs font-semibold text-terracotta">
                    Stage {stage.number}
                  </span>
                  <h2 className="mt-3 font-editorial text-3xl font-medium text-ink">
                    {stage.number} &mdash; {stage.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                    {stage.summary}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl border border-stone bg-cream p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Written elements in this stage
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {stage.artifacts.map((artifact) => (
                        <span
                          key={artifact}
                          className="rounded-full border border-stone-strong bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-ink"
                        >
                          {artifact}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Supporting Principles */}
        <div className="mt-16">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            Supporting principles
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
            Three rules that keep the work legible.
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((principle, idx) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-espresso-border bg-espresso p-7 text-[#F7F3EC]"
              >
                <span className="font-mono text-xs text-amber-label">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-editorial text-2xl font-medium text-white">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D6CEC5]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-stone bg-parchment/80 p-8">
          <div>
            <h2 className="font-editorial text-2xl font-medium text-ink">
              See how these stages look in an example plan
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              The Work page walks through a six-week planning example for a
              fictional SaaS tool.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/work/"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink hover:bg-cream"
            >
              Read illustrative scenario
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact/"
              className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white hover:bg-terracotta-hover"
            >
              Discuss a build
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
