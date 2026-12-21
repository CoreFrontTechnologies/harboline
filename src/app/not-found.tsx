import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-editorial-grid py-24">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
          404 &middot; Route not found
        </p>
        <h1 className="mt-3 font-editorial text-4xl font-medium text-ink sm:text-5xl">
          This page is not in the site scope.
        </h1>
        <p className="mt-4 text-base text-ink-secondary">
          Return to the Harborline homepage or browse the six engineering
          services.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-white hover:bg-terracotta-hover"
          >
            Back to home
          </Link>
          <Link
            href="/services/"
            className="rounded-full border border-stone-strong bg-surface px-6 py-2.5 text-sm font-medium text-ink hover:bg-parchment"
          >
            View services
          </Link>
        </div>
      </div>
    </div>
  );
}
