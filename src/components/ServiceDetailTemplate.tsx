import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ServiceDefinition, SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site-config";

export function ServiceDetailTemplate({
  service,
}: {
  service: ServiceDefinition;
}) {
  const relatedServices = SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.introduction,
    provider: {
      "@type": "ProfessionalService",
      name: SITE_CONFIG.brandName,
    },
  };

  return (
    <div className="bg-editorial-grid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services/" },
            { label: service.title },
          ]}
        />

        {/* Hero / Header */}
        <div className="grid gap-10 border-b border-stone pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
                Service {service.number}
              </span>
              {service.isSpecialistOption && (
                <span className="rounded-full border border-terracotta/30 bg-terracotta-soft px-3 py-0.5 font-mono text-[11px] font-medium text-terracotta">
                  {service.specialistLabel || "Labeled specialist capability"}
                </span>
              )}
            </div>
            <h1 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              {service.title}.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-secondary">
              {service.introduction}
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
            >
              Discuss a build
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Who it is for & The job to be done */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone bg-surface p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Who it is for
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink">
              {service.whoItIsFor}
            </p>
          </div>
          <div className="rounded-2xl border border-stone bg-parchment/70 p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              The job to be done
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink">
              {service.jobToBeDone}
            </p>
          </div>
        </div>

        {/* Included vs Not Included */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone bg-surface p-7">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              Included
            </h2>
            <ul className="mt-5 space-y-3.5">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-terracotta-soft text-terracotta">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-espresso-border bg-espresso p-7 text-[#F7F3EC]">
            <h2 className="font-editorial text-2xl font-medium text-white">
              Not included
            </h2>
            <ul className="mt-5 space-y-3.5">
              {service.notIncluded.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#D6CEC5] sm:text-base">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-espresso-border bg-espresso-card text-amber-label">
                    <Minus className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Deliverables & What the client needs to supply */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone bg-surface p-7">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              Deliverables
            </h2>
            <ul className="mt-5 space-y-3">
              {service.deliverables.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 border-b border-stone/70 pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-terracotta">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-ink sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-stone bg-surface p-7">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              What the client needs to supply
            </h2>
            <ul className="mt-5 space-y-3">
              {service.clientSupplies.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 border-b border-stone/70 pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-ink-muted">
                    0{idx + 1}
                  </span>
                  <span className="text-sm text-ink-secondary sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* How the work is carried out + How progress is measured */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-stone bg-surface p-7 lg:col-span-7">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              How the work is carried out
            </h2>
            <ol className="mt-5 space-y-4">
              {service.howCarriedOut.map((step, idx) => (
                <li key={step} className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-stone bg-cream font-mono text-xs font-semibold text-ink">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-stone bg-parchment/80 p-7 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
                How progress is measured
              </p>
              <p className="mt-4 font-editorial text-xl leading-relaxed text-ink">
                {service.howMeasured}
              </p>
            </div>
            <div className="mt-6 border-t border-stone pt-4 text-xs text-ink-muted">
              No predetermined outcomes, certifications, or uptime commitments are implied.
            </div>
          </div>
        </div>

        {/* Relevant FAQs */}
        <div className="mt-14">
          <h2 className="font-editorial text-3xl font-medium text-ink">
            Questions about this service
          </h2>
          <div className="mt-6">
            <FAQAccordion items={service.faqs} includeSchema />
          </div>
        </div>

        {/* Related Services */}
        <div className="mt-14">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-editorial text-3xl font-medium text-ink">
              Related services
            </h2>
            <Link
              href="/services/"
              className="text-sm font-medium text-terracotta hover:underline"
            >
              All services
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.href}
                className="group flex flex-col justify-between rounded-2xl border border-stone bg-surface p-6 transition-colors hover:border-ink/30"
              >
                <div>
                  <span className="font-mono text-xs text-ink-muted">
                    Service {rel.number}
                  </span>
                  <h3 className="mt-2 font-editorial text-xl font-medium text-ink group-hover:text-terracotta">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-secondary">
                    {rel.introduction}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-terracotta">
                  Read scope
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-3xl border border-espresso-border bg-espresso p-8 text-[#F7F3EC] sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-amber-label">
                Next step
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-white">
                Discuss a build
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B7ADA2] sm:text-base">
                Tell us what you want built, what already exists, and whether any
                blockchain or Web3 work is actually in scope. Do not send
                credentials, secrets, or customer data through the form.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact/"
                className="rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
              >
                Discuss a build
              </Link>
              <Link
                href="/work/"
                className="rounded-full border border-espresso-border bg-espresso-card px-6 py-3 text-sm font-medium text-[#E7E0D7] transition-colors hover:border-[#52463B] hover:text-white"
              >
                See an illustrative scenario
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
