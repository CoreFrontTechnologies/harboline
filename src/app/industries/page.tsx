import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Industries and use cases",
  description:
    "Situations the Harborline engineering offer is designed for. Intended use cases, not claims of completed client projects.",
};

const SECTORS = [
  {
    number: "01",
    title: "B2B software products",
    description:
      "Web applications and APIs for a defined user and a first release the product team can accept.",
    fitNotes: [
      "Product discovery and technical planning before build scope expands.",
      "Browser-based workflows with explicit roles, permissions, and retestable acceptance checks.",
      "API contracts with named field owners and documented error cases.",
    ],
    diagramLabel: "Intended architecture slice",
    diagramNodes: ["Product spec", "Web app", "API contract", "Acceptance checks"],
    relatedHref: "/services/web-applications/",
    relatedLabel: "Web application engineering",
  },
  {
    number: "02",
    title: "Internal business software",
    description:
      "Tools for staff workflows, with roles and data rules written before the build.",
    fitNotes: [
      "Clear identification of who uses the tool and who has authority to accept the release.",
      "Integrations limited to systems your organization already controls or is approved to use.",
      "Operational handover notes naming who watches alerts and routine checks.",
    ],
    diagramLabel: "Intended workflow slice",
    diagramNodes: ["Staff roles", "Data rules", "Internal tool", "Monitoring owner"],
    relatedHref: "/services/product-discovery/",
    relatedLabel: "Product discovery and planning",
  },
  {
    number: "03",
    title: "Mobile product teams",
    description:
      "iOS and Android work tied to a store account the company controls, without a ranking promise.",
    fitNotes: [
      "Platform scope (iOS, Android, or both) written down before implementation.",
      "Device test plan covering the agreed hardware and OS matrix.",
      "Release notes prepared for submission from your organization's own store account.",
    ],
    diagramLabel: "Intended release slice",
    diagramNodes: ["Platform scope", "App build", "Device test plan", "Client store account"],
    relatedHref: "/services/mobile-apps/",
    relatedLabel: "Mobile apps",
  },
  {
    number: "04",
    title: "Documentation and integration slices",
    description:
      "A public technical site, a documentation hub, or integration tooling. Blockchain and Web3 engineering is available here only when the engagement includes that work.",
    fitNotes: [
      "Scoped strictly to a public site, maintainable documentation hub, or specific integration tooling.",
      "Written boundary note stating what was included and what was left out.",
      "No community marketing, token promotion, or network availability promises.",
    ],
    diagramLabel: "Labeled specialist boundary",
    diagramNodes: ["Written inclusion", "Public site / docs", "Integration tool", "Boundary note"],
    relatedHref: "/services/blockchain-web3/",
    relatedLabel: "Blockchain and Web3 engineering",
    isSpecialist: true,
  },
];

export default function IndustriesPage() {
  return (
    <div className="bg-editorial-grid">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Industries and use cases" },
          ]}
        />

        <div className="max-w-3xl border-b border-stone pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
            Intended fit
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Industries and use cases.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-secondary">
            These are situations the offer is designed for. They are not a
            claim that Harborline has already completed a project in each one.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {SECTORS.map((sector) => (
            <section
              key={sector.number}
              className={`flex flex-col justify-between rounded-3xl border p-7 sm:p-8 ${
                sector.isSpecialist
                  ? "border-stone-strong bg-parchment/80"
                  : "border-stone bg-surface"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-terracotta">
                    Use case {sector.number}
                  </span>
                  {sector.isSpecialist && (
                    <span className="rounded-full border border-terracotta/30 bg-terracotta-soft px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-terracotta">
                      Web3 only when included
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-editorial text-3xl font-medium text-ink">
                  {sector.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                  {sector.description}
                </p>

                {/* Explanatory mini-diagram */}
                <div className="mt-6 rounded-2xl border border-stone bg-cream p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Explanatory illustration &middot; {sector.diagramLabel}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {sector.diagramNodes.map((node, idx) => (
                      <React.Fragment key={node}>
                        <span className="rounded-lg border border-stone bg-surface px-2.5 py-1 font-mono text-xs text-ink">
                          {node}
                        </span>
                        {idx < sector.diagramNodes.length - 1 && (
                          <span className="font-mono text-xs text-terracotta">
                            -&gt;
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                  {sector.fitNotes.map((note) => (
                    <li key={note}>&bull; {note}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-stone pt-5">
                <Link
                  href={sector.relatedHref}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:underline"
                >
                  {sector.relatedLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-espresso-border bg-espresso p-8 text-[#F7F3EC] sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-editorial text-3xl font-medium text-white">
                Need to frame a specific workflow?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B7ADA2] sm:text-base">
                Outline what already exists, what needs to be built, and who
                will accept the first release.
              </p>
            </div>
            <Link
              href="/contact/"
              className="w-fit rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
            >
              Discuss a build
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
