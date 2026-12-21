import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { FOOTER_NAV_ITEMS, SERVICE_NAV_ITEMS, SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-stone bg-parchment/70 text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-editorial text-2xl font-medium tracking-tight text-ink"
            >
              {SITE_CONFIG.brandName}
            </Link>
            <p className="mt-3 max-w-md text-base font-medium text-ink">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
              {SITE_CONFIG.shortDescription}
            </p>
          </div>

          {/* Site navigation */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-secondary transition-colors hover:text-terracotta"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Capabilities
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_NAV_ITEMS.filter((item) => item.href !== "/services/").map(
                (item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-ink-secondary transition-colors hover:text-terracotta"
                    >
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="rounded-full border border-stone bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Legal & Registered Address */}
        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-stone pt-8 md:flex-row md:items-end">
          <div className="space-y-2 text-xs leading-relaxed text-ink-secondary">
            <p className="font-medium text-ink">{SITE_CONFIG.legalOperator}</p>
            <p>{SITE_CONFIG.addressNote}</p>
            <address className="not-italic text-ink-muted">
              {SITE_CONFIG.addressLines.join(", ")}
            </address>
          </div>

          <a
            href="#top"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-stone-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-cream"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
