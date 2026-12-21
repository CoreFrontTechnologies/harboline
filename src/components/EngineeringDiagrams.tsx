import React from "react";

export function ScopeComparisonDiagram() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left: Undefined build */}
      <div className="rounded-2xl border border-stone bg-surface p-6 sm:p-8">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border border-stone bg-parchment px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
            Explanatory illustration · Undefined project
          </span>
        </div>
        <h3 className="mt-4 font-editorial text-2xl font-medium text-ink">
          Decisions scattered across conversations
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          Pages, API fields, mobile scope, and release checks live in separate
          threads with no single boundary.
        </p>

        <div className="mt-6 space-y-3 font-mono text-xs">
          <div className="rounded-xl border border-dashed border-stone-strong bg-cream p-3.5 text-ink-secondary">
            [Chat thread] &ldquo;Can we also add a mobile view before launch?&rdquo;
          </div>
          <div className="rounded-xl border border-dashed border-stone-strong bg-cream p-3.5 text-ink-secondary">
            [API guess] Payload fields implied, no error contract or field owner
          </div>
          <div className="rounded-xl border border-dashed border-stone-strong bg-cream p-3.5 text-ink-secondary">
            [Release] No named responder for monitoring checks
          </div>
        </div>
      </div>

      {/* Right: Defined build */}
      <div className="rounded-2xl border border-espresso-border bg-espresso p-6 text-[#F7F3EC] sm:p-8">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border border-amber-label/40 bg-amber-label/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-amber-label">
            Explanatory illustration · Written boundary
          </span>
        </div>
        <h3 className="mt-4 font-editorial text-2xl font-medium text-white">
          Workflows, contracts, and checks aligned first
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#B7ADA2]">
          Harborline writes the boundary first, then builds the slice that
          boundary allows.
        </p>

        <div className="mt-6 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between rounded-xl border border-espresso-border bg-espresso-card p-3.5">
            <span className="text-[#E7E0D7]">01. Workflows &amp; non-goals</span>
            <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-espresso">
              SIGNED SCOPE
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-espresso-border bg-espresso-card p-3.5">
            <span className="text-[#E7E0D7]">02. Architecture &amp; API contract</span>
            <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-espresso">
              FIELD OWNERS
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-espresso-border bg-espresso-card p-3.5">
            <span className="text-[#E7E0D7]">03. Acceptance &amp; monitoring checks</span>
            <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-espresso">
              RETESTABLE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FictionalApiDiagram() {
  return (
    <div className="rounded-2xl border border-stone bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-terracotta">
            Explanatory diagram · Fictional SaaS tool
          </p>
          <p className="mt-1 text-sm font-medium text-ink">
            Illustrative five-document boundary around one example API
          </p>
        </div>
        <span className="rounded-full border border-stone bg-parchment px-3 py-1 font-mono text-[11px] text-ink-secondary">
          Not a delivered system
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-5">
        {[
          {
            step: "Doc 01",
            title: "Architecture review",
            detail: "Maps the single example API and existing callers.",
          },
          {
            step: "Doc 02",
            title: "API contract",
            detail: "Names request fields, response schema, and error cases.",
          },
          {
            step: "Doc 03",
            title: "Test plan",
            detail: "Defines the controlled fictional test (800 ms -> 500 ms target).",
          },
          {
            step: "Doc 04",
            title: "Staged deployment",
            detail: "Sequences rollout steps and rollback checks.",
          },
          {
            step: "Doc 05",
            title: "Monitoring checklist",
            detail: "Assigns a named owner to each check.",
          },
        ].map((node, idx) => (
          <div
            key={node.step}
            className="relative flex flex-col justify-between rounded-xl border border-stone bg-cream p-4"
          >
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-terracotta">
                {node.step}
              </span>
              <h4 className="mt-1.5 font-editorial text-lg font-medium text-ink">
                {node.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {node.detail}
              </p>
            </div>
            <div className="mt-4 font-mono text-[10px] text-ink-muted">
              {idx < 4 ? "-> Feeds next stage" : "-> Handover complete"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
