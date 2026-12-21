"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { MAIN_NAV_ITEMS, SERVICE_NAV_ITEMS, SITE_CONFIG } from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isServiceActive = pathname?.startsWith("/services");

  return (
    <header className="sticky top-0 z-50 border-b border-stone bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-editorial text-2xl font-medium tracking-tight text-ink transition-colors hover:text-terracotta"
        >
          {SITE_CONFIG.brandName}
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-parchment text-ink"
                : "text-ink-secondary hover:bg-parchment/70 hover:text-ink"
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                isServiceActive
                  ? "bg-parchment text-ink"
                  : "text-ink-secondary hover:bg-parchment/70 hover:text-ink"
              }`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-[440px] rounded-2xl border border-stone bg-surface p-3 shadow-lg">
                  <div className="mb-2 px-3 pt-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Engineering capabilities
                    </p>
                  </div>
                  <div className="space-y-1">
                    {SERVICE_NAV_ITEMS.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`block rounded-xl px-3 py-2.5 transition-colors ${
                            active ? "bg-parchment" : "hover:bg-cream"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-ink">
                              {item.label}
                            </span>
                            {item.badge && (
                              <span className="rounded-full border border-stone bg-parchment px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink-secondary">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-ink-secondary">
                            {item.description}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {MAIN_NAV_ITEMS.filter((item) => item.href !== "/").map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-parchment text-ink"
                    : "text-ink-secondary hover:bg-parchment/70 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/work/"
            className="rounded-full border border-stone-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-parchment"
          >
            Illustrative scenario
          </Link>
          <Link
            href="/contact/"
            className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
          >
            Discuss a build
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone bg-surface text-ink lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone bg-cream px-4 pb-6 pt-4 lg:hidden">
          <nav aria-label="Mobile" className="space-y-1">
            <Link
              href="/"
              className={`block rounded-xl px-3 py-2.5 text-base font-medium ${
                pathname === "/" ? "bg-parchment text-ink" : "text-ink-secondary"
              }`}
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-base font-medium text-ink-secondary"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="ml-3 mt-1 space-y-1 border-l border-stone pl-3">
                  {SERVICE_NAV_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-lg px-2.5 py-2 text-sm text-ink-secondary hover:bg-parchment hover:text-ink"
                    >
                      <span className="font-medium text-ink">{item.label}</span>
                      {item.badge && (
                        <span className="ml-2 rounded-full border border-stone bg-parchment px-2 py-0.5 font-mono text-[10px] text-ink-secondary">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {MAIN_NAV_ITEMS.filter((item) => item.href !== "/").map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-xl px-3 py-2.5 text-base font-medium ${
                  pathname?.startsWith(item.href)
                    ? "bg-parchment text-ink"
                    : "text-ink-secondary"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-4 flex flex-col gap-2.5 border-t border-stone pt-4">
              <Link
                href="/work/"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-stone-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink"
              >
                See an illustrative scenario
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-terracotta px-4 py-2.5 text-sm font-semibold text-white"
              >
                Discuss a build
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
