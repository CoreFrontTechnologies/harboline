import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe,
  GitBranch,
  Smartphone,
  Cloud,
  Layers,
  FileCheck2,
} from "lucide-react";
import { HeroScopeWorkbench } from "@/components/HeroScopeWorkbench";
import { ScopeComparisonDiagram } from "@/components/EngineeringDiagrams";
import { FAQAccordion } from "@/components/FAQAccordion";
import { SERVICES } from "@/data/services";
import { INSIGHTS } from "@/data/insights";
import { GLOBAL_FAQS } from "@/data/faqs";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "product-discovery": <Compass className="h-5 w-5" />,
  "web-applications": <Globe className="h-5 w-5" />,
  "apis-integrations": <GitBranch className="h-5 w-5" />,
  "mobile-apps": <Smartphone className="h-5 w-5" />,
  "cloud-operations": <Cloud className="h-5 w-5" />,
  "blockchain-web3": <Layers className="h-5 w-5" />,
};

const BUYERS = [
  {
    title: "Product and engineering leads",
    description:
      "You need a first release written as workflows, interfaces, and acceptance checks before implementation spreads past the decision.",
  },
  {
    title: "Companies building internal software",
    description:
      "The job is a tool your staff will actually use. The plan names the data, the roles, and the person who can accept the result.",
  },
  {
    title: "Teams shipping a mobile app",
    description:
      "You need an iOS app, an Android app, or both, submitted from an account you control. Store placement is outside the promise.",
  },
  {
    title: "Teams with a narrow Web3 need",
    description:
      "You may need a public site, a documentation hub, or integration tooling. That work is named on its own, and it is not assumed for every engagement.",
  },
];

const APPROACH_STAGES = [
  {
    step: "01",
    title: "Frame the job.",
    detail:
      "Write the user, the workflow, existing systems, constraints, and non-goals before choosing how to build.",
  },
  {
    step: "02",
    title: "Plan the slice.",
    detail:
      "Architecture, API contracts, acceptance criteria, and release checks cover the work that is actually in scope.",
  },
  {
    step: "03",
    title: "Build what was accepted.",
    detail:
      "Implementation stays inside that writing. Web3 work proceeds only when the engagement includes it.",
  },
  {
    step: "04",
    title: "Hand over the operating picture.",
    detail:
      "Deployment notes, test results, and monitoring checks name an owner. A figure in a test plan stays a target.",
  },
];

const DELIVERABLES = [
  "Discovery note",
  "Scope boundary",
  "Web application for the agreed scope",
  "Interface contract",
  "App build for the agreed scope",
  "Test notes",
  "Deployment notes",
  "Monitoring checklist",
  "Handover documentation",
];

const USE_CASES = [
  {
    title: "B2B software products",
    description:
      "Web applications and APIs for a defined user and a first release the product team can accept.",
  },
  {
    title: "Internal business software",
    description:
      "Tools for staff workflows, with roles and data rules written before the build.",
  },
  {
    title: "Mobile product teams",
    description:
      "iOS and Android work tied to a store account the company controls, without a ranking promise.",
  },
  {
    title: "Documentation and integration slices",
    description:
      "A public technical site, a documentation hub, or integration tooling. Blockchain and Web3 engineering is available here only when the engagement includes that work.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-editorial-grid">
      {/* SECTION 1 — HERO (Mailwright-inspired editorial left + dark workbench right) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              Software and digital engineering
            </p>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              Software, mobile, and cloud engineering with the scope written down
              first.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Harborline helps teams plan a product, build web and mobile
              software, connect APIs, and leave an operating checklist.
              Blockchain and Web3 engineering is a labeled capability for a site,
              a documentation hub, or integration tooling, and it is only offered
              when the engagement includes that work.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact/"
                className="rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
              >
                Discuss a build
              </Link>
              <Link
                href="/work/"
                className="rounded-full border border-stone-strong bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-parchment"
              >
                See an illustrative scenario
              </Link>
            </div>

            <p className="mt-6 max-w-lg text-xs leading-relaxed text-ink-muted">
              Define the work. Write the boundary. Build what was accepted. Hand
              over what the team needs to operate it.
            </p>
          </div>

          <div className="lg:col-span-6">
            <HeroScopeWorkbench />
          </div>
        </div>
      </section>

      {/* SECTION 2 — WHO THE WORK IS FOR */}
      <section className="border-t border-stone bg-parchment/55 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Audience
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
              The buyers this work is built around.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BUYERS.map((buyer, idx) => (
              <div
                key={buyer.title}
                className="flex flex-col justify-between rounded-2xl border border-stone bg-surface p-6"
              >
                <div>
                  <span className="font-mono text-xs text-terracotta">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-editorial text-xl font-medium text-ink">
                    {buyer.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {buyer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — SERVICES */}
      <section className="border-t border-stone py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Capabilities
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                What the engagement can include.
              </h2>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
            >
              View services overview
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className={`group flex flex-col justify-between rounded-2xl border p-7 transition-colors ${
                  service.isSpecialistOption
                    ? "border-stone-strong bg-parchment/75 hover:border-terracotta/50"
                    : "border-stone bg-surface hover:border-ink/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone bg-cream text-terracotta">
                      {SERVICE_ICONS[service.slug]}
                    </span>
                    {service.isSpecialistOption ? (
                      <span className="rounded-full border border-terracotta/30 bg-terracotta-soft px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-terracotta">
                        Labeled specialist option
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-ink-muted">
                        {service.number}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-editorial text-2xl font-medium text-ink group-hover:text-terracotta">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {service.introduction}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta">
                  Read service scope
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — THE PROBLEM */}
      <section className="border-t border-stone bg-parchment/55 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Why scope drifts
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
              Build work starts before the boundary is written.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              Pages, API fields, mobile scope, and release checks often live in
              separate conversations. Harborline writes the boundary first, then
              builds the slice that boundary allows.
            </p>
          </div>

          <div className="mt-10">
            <ScopeComparisonDiagram />
          </div>
        </div>
      </section>

      {/* SECTION 5 — APPROACH */}
      <section className="border-t border-stone py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Engineering process
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                A plan, then the named slice.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Discovery states the job and the non-goals. Engineering stays
                inside that writing. Blockchain and Web3 work is scheduled only
                when the engagement includes it.
              </p>
            </div>
            <Link
              href="/approach/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
            >
              Read our approach
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-stone bg-surface p-6"
              >
                <span className="inline-flex rounded-full border border-stone bg-cream px-3 py-1 font-mono text-xs font-semibold text-terracotta">
                  Stage {stage.step}
                </span>
                <h3 className="mt-4 font-editorial text-2xl font-medium text-ink">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — DELIVERABLES */}
      <section className="border-t border-stone bg-parchment/55 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Handover &amp; verification
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                Artifacts a team can retest.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                Expect a scope note, the software or interface that was agreed,
                acceptance or test notes, and a handover that names what is
                still open. A target in a test plan stays labeled as a target.
              </p>
              <p className="mt-4 text-xs text-ink-muted">
                Deliverables depend on the service selected in the written scope
                and do not imply prior delivery to a named client.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
              {DELIVERABLES.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-stone bg-surface p-4"
                >
                  <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <span className="text-sm font-medium text-ink">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — WORK */}
      <section className="border-t border-stone py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-espresso-border bg-espresso p-8 text-[#F7F3EC] sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-wider text-amber-label">
                  Illustrative scenario
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-white sm:text-4xl">
                  Representative work, not a scoreboard.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D6CEC5]">
                  There are no published client counts, revenue figures, or
                  testimonials on this site. The work page shows one labelled
                  example of how a project could be structured. It is not a
                  completed Harborline engagement.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link
                  href="/work/"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                >
                  Read the illustrative scenario
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — INDUSTRIES AND USE CASES */}
      <section className="border-t border-stone bg-parchment/55 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Intended fit
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                Where the work tends to fit.
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                These are intended use cases the offer is designed for, not
                claims of completed projects in each sector.
              </p>
            </div>
            <Link
              href="/industries/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
            >
              Explore use cases
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {USE_CASES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-stone bg-surface p-7"
              >
                <h3 className="font-editorial text-2xl font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — INSIGHTS */}
      <section className="border-t border-stone py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Insights
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                Practical notes from the way we would run the work.
              </h2>
            </div>
            <Link
              href="/insights/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
            >
              All insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {INSIGHTS.map((article) => (
              <Link
                key={article.slug}
                href={article.href}
                className="group flex flex-col justify-between rounded-2xl border border-stone bg-surface p-7 transition-colors hover:border-ink/30"
              >
                <div>
                  <span className="rounded-full border border-stone bg-cream px-3 py-1 font-mono text-[11px] text-ink-secondary">
                    {article.tag}
                  </span>
                  <h3 className="mt-4 font-editorial text-2xl font-medium text-ink group-hover:text-terracotta">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {article.openingStatement}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta">
                  Read note
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — FAQs */}
      <section className="border-t border-stone bg-parchment/55 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Questions
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                Common questions
              </h2>
            </div>
            <Link
              href="/faqs/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
            >
              View full FAQ page
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8">
            <FAQAccordion items={GLOBAL_FAQS.slice(0, 4)} />
          </div>
        </div>
      </section>

      {/* SECTION 11 — FINAL CTA */}
      <section className="border-t border-stone py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-stone bg-surface p-8 text-center shadow-sm sm:p-12">
            <h2 className="font-editorial text-3xl font-medium text-ink sm:text-4xl">
              Discuss a build.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
              Tell us what you want built, what already exists, and whether any
              blockchain or Web3 work is actually in scope.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-xs text-ink-muted">
              Do not send credentials, secrets, or customer data through this
              form. It is not connected to an inbox yet.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact/"
                className="rounded-full bg-terracotta px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
              >
                Discuss a build
              </Link>
              <Link
                href="/work/"
                className="rounded-full border border-stone-strong bg-cream px-7 py-3 text-sm font-medium text-ink transition-colors hover:bg-parchment"
              >
                See an illustrative scenario
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
