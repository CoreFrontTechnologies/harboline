import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FictionalApiDiagram } from "@/components/EngineeringDiagrams";

export const metadata: Metadata = {
  title: "Illustrative engineering scenario",
  description:
    "Illustrative scenario — not a real client engagement or reported result. A six-week engineering plan for an example SaaS tool.",
};

const SCENARIO_METRICS = [
  {
    figure: "Example duration",
    value: "6 weeks",
    meaning:
      "A planning window for this fictional scenario, not a delivery promise for other work.",
  },
  {
    figure: "p95 API latency baseline",
    value: "800 ms",
    meaning:
      "p95 means the 95th percentile. This baseline is set in a controlled fictional test. It is not a production measurement.",
  },
  {
    figure: "p95 API latency target",
    value: "500 ms",
    meaning:
      "A target in the same fictional test. Not a delivered outcome or a production SLA.",
  },
  {
    figure: "Difference between baseline and target",
    value: "300 ms",
    meaning:
      "800 ms minus 500 ms. Arithmetic on the fictional pair, not a result delivered for a client.",
  },
];

export default function WorkScenarioPage() {
  return (
    <div className="bg-editorial-grid">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Work — illustrative scenario" },
          ]}
        />

        {/* Prominent Top Disclaimer */}
        <div
          role="note"
          className="mb-8 flex items-start gap-3 rounded-2xl border border-terracotta/30 bg-terracotta-soft p-5 text-ink"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
              Illustrative scenario &mdash; not a real client engagement or
              reported result.
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
              Example SaaS tool, not a client. This fictional SaaS tool shows how
              Harborline would structure a short engineering plan. It is not a
              product Harborline has shipped. The latency figures are a baseline
              and a target in a controlled fictional test.
            </p>
          </div>
        </div>

        {/* Title */}
        <div className="max-w-3xl border-b border-stone pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            Structured planning example
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            A six-week engineering plan for an example SaaS tool.
          </h1>
        </div>

        {/* Challenge & Starting Assumptions */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-stone bg-surface p-7 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
              Challenge
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink">
              The fictional team had an API that product staff described as slow
              at the tail, and no shared document for the architecture, the API
              contract, the tests, the deployment path, or monitoring.
            </p>
            <div className="mt-6 border-t border-stone pt-5">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Strategy
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Review the architecture, write the API contract, and attach a
                test plan, a staged deployment plan, and a monitoring checklist.
                Keep the latency numbers as a target pair for the fictional
                test.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-stone bg-parchment/75 p-7 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Starting assumptions
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              <li>
                &bull; The example covers one API used by the fictional tool.
              </li>
              <li>
                &bull; The baseline and the target belong to a controlled
                fictional test, not to production traffic.
              </li>
              <li>
                &bull; Six weeks is the sample window for the planning
                documents, not a promise that every build finishes in six weeks.
              </li>
              <li>
                &bull; Store submission, blockchain work, and an availability
                commitment are outside this example.
              </li>
            </ul>
          </div>
        </div>

        {/* Fictional Architecture / Scope Diagram */}
        <div className="mt-10">
          <FictionalApiDiagram />
        </div>

        {/* Scope & Deliverables + Timeline + What would be measured */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-stone bg-surface p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Scope and deliverables
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-medium text-ink">
              Five scoped documents
            </h2>
            <ol className="mt-4 space-y-2.5 text-sm font-medium text-ink">
              <li>1. Architecture review.</li>
              <li>2. API contract.</li>
              <li>3. Test plan.</li>
              <li>4. Staged deployment plan.</li>
              <li>5. Monitoring checklist.</li>
            </ol>
          </div>

          <div className="rounded-2xl border border-stone bg-surface p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Timeline
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-medium text-ink">
              Sample planning window
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Six weeks in the fictional plan, from the start of the
              architecture review to handover of the monitoring checklist. Early
              weeks cover the review and the API contract. Later weeks cover the
              test plan, the staged deployment plan, and the monitoring
              checklist.
            </p>
            <p className="mt-4 text-xs text-ink-muted">
              Six weeks is the sample planning window, not a delivery promise
              for other projects.
            </p>
          </div>

          <div className="rounded-2xl border border-stone bg-surface p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              What would be measured
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-medium text-ink">
              Criteria in the example
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
              <li>
                &bull; Whether each of the five scoped documents exists and
                names an owner.
              </li>
              <li>&bull; The fictional p95 API latency baseline.</li>
              <li>&bull; The fictional p95 API latency target.</li>
              <li>
                &bull; The arithmetic gap between those two fictional numbers.
              </li>
            </ul>
          </div>
        </div>

        {/* Scenario Table */}
        <section className="mt-12 rounded-3xl border border-stone bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
                Fictional scenario figures &mdash; not a client result
              </p>
              <h2 className="mt-1 font-editorial text-3xl font-medium text-ink">
                Baseline versus target table
              </h2>
            </div>
            <span className="rounded-full border border-terracotta/30 bg-terracotta-soft px-3.5 py-1 font-mono text-xs font-medium text-terracotta">
              Controlled fictional test only
            </span>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-stone text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="py-3 pr-4">Sample figure</th>
                  <th className="px-4 py-3 text-right font-mono">Value</th>
                  <th className="py-3 pl-6">What it means</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone text-sm">
                {SCENARIO_METRICS.map((row) => (
                  <tr key={row.figure}>
                    <td className="py-4 pr-4 font-medium text-ink">
                      {row.figure}
                    </td>
                    <td className="px-4 py-4 text-right font-mono font-semibold text-ink">
                      {row.value}
                    </td>
                    <td className="py-4 pl-6 leading-relaxed text-ink-secondary">
                      {row.meaning}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 rounded-xl border border-stone bg-cream p-3.5 text-xs text-ink-secondary">
            Reminder: All figures above belong to a fictional planning scenario
            and a controlled fictional test. Nothing in this table is a
            delivered Harborline result or a production SLA.
          </p>
        </section>

        {/* How the sample numbers are calculated */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone bg-surface p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Arithmetic explanation
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-medium text-ink">
              How the sample numbers are calculated
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              The fictional baseline is 800 ms and the fictional target is 500
              ms. 800 minus 500 is 300, so the target sits 300 ms under the
              baseline. 300 divided by 800 is 0.375, which is 37.5 percent.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              That percent is the relative gap between two numbers in a
              controlled fictional test. It is not a success rate, not the share
              of requests under the target, not a delivered outcome, and not a
              production SLA.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              The example does not say how many requests were sent, and it does
              not treat the target as something Harborline has achieved.
            </p>
          </div>

          <div className="rounded-2xl border border-espresso-border bg-espresso p-7 text-[#F7F3EC]">
            <p className="font-mono text-xs uppercase tracking-wider text-amber-label">
              Limitations
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-medium text-white">
              What this example does not show
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#D6CEC5]">
              <li>
                &bull; The tool, the documents, and the latency pair are
                invented.
              </li>
              <li>
                &bull; A controlled fictional test is not production traffic.
              </li>
              <li>&bull; The 500 ms figure is a target, not an outcome.</li>
              <li>
                &bull; The 37.5 percent figure is not a success rate.
              </li>
              <li>
                &bull; Nothing in the table is an uptime commitment, a
                certification, or a Harborline client result.
              </li>
            </ul>
          </div>
        </div>

        {/* Lessons & Evidence required */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone bg-parchment/75 p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
              Takeaways
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-medium text-ink">
              Lessons this example is meant to show
            </h2>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              <li>
                1. Write the contract and the test method before a latency
                number becomes a goal.
              </li>
              <li>
                2. Keep the baseline, the target, and any later measurement in
                separate lines.
              </li>
              <li>
                3. A six-week plan can specify the work. It does not, by itself,
                show that a target was met.
              </li>
            </ol>
          </div>

          <div className="rounded-2xl border border-stone bg-surface p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Publishing standard
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-medium text-ink">
              Evidence required to publish this as a real case study
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              <li>
                &bull; The architecture review, API contract, test plan, staged
                deployment plan, and monitoring checklist from a real engagement.
              </li>
              <li>
                &bull; The test method, dates, and raw latency export, if a real
                measurement were ever published.
              </li>
              <li>
                &bull; A statement of work that matches the six-week scope.
              </li>
              <li>
                &bull; Permission from the company to be named, if the
                engagement were real.
              </li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-stone bg-surface p-8">
          <div>
            <h2 className="font-editorial text-2xl font-medium text-ink">
              Want to structure a scope boundary like this?
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Read the companion engineering note or draft an outline of what
              you need built.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/insights/contract-before-latency/"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-strong bg-cream px-5 py-2.5 text-sm font-medium text-ink hover:bg-parchment"
            >
              Read API contract note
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
