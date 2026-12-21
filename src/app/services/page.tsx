import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Each Harborline service names who it is for, what is included, what is not, and how progress is judged.",
};

export default function ServicesOverviewPage() {
  return (
    <div className="bg-editorial-grid">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Services" }]}
        />

        <div className="max-w-3xl border-b border-stone pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
            Capabilities &amp; boundaries
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Services
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-secondary">
            Each service below names who it is for, what is included, what is
            not, and how progress is judged. Nothing here promises a
            predetermined result.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {SERVICES.map((service) => (
            <section
              key={service.slug}
              className={`rounded-3xl border p-7 sm:p-9 ${
                service.isSpecialistOption
                  ? "border-stone-strong bg-parchment/80"
                  : "border-stone bg-surface"
              }`}
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-terracotta">
                      Service {service.number}
                    </span>
                    {service.isSpecialistOption && (
                      <span className="rounded-full border border-terracotta/30 bg-terracotta-soft px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-terracotta">
                        Labeled specialist option
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 font-editorial text-3xl font-medium text-ink">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                    {service.introduction}
                  </p>
                  <div className="mt-6">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                    >
                      View full scope
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-2xl border border-stone bg-cream p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Included
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                      {service.included.slice(0, 3).map((item) => (
                        <li key={item} className="leading-relaxed">
                          &bull; {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-espresso-border bg-espresso p-5 text-[#F7F3EC]">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-amber-label">
                      Not included
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-[#D6CEC5]">
                      {service.notIncluded.slice(0, 3).map((item) => (
                        <li key={item} className="leading-relaxed">
                          &bull; {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
