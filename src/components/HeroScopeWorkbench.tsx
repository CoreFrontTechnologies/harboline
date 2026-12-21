"use client";

import React, { useState } from "react";
import Link from "next/link";

type StageKey = "frame" | "plan" | "build" | "handover";

interface StageSpec {
  key: StageKey;
  tabLabel: string;
  badges: string[];
  header: string;
  subHeader: string;
  artifactTitle: string;
  tokens: { label: string; value: string }[];
  bodyLines: string[];
  web3Line: string;
}

const STAGES: StageSpec[] = [
  {
    key: "frame",
    tabLabel: "01 Frame",
    badges: ["WRITTEN SCOPE", "NON-GOALS NAMED", "OWNER SET"],
    header: "Stage 01 — Frame the job",
    subHeader: "Illustrative artifact structure. Not a live client deliverable.",
    artifactTitle: "Discovery note & boundary",
    tokens: [
      { label: "first_release", value: "core_workflows" },
      { label: "acceptor", value: "product_lead" },
    ],
    bodyLines: [
      "User jobs, existing systems, and hard constraints are written down before architecture or implementation begins.",
      "Ideas outside the first release move to a separate later list so build scope does not drift.",
    ],
    web3Line:
      "Labeled Web3 option: explicitly excluded unless the engagement names a public site, docs hub, or integration tool.",
  },
  {
    key: "plan",
    tabLabel: "02 Plan",
    badges: ["API CONTRACT", "ACCEPTANCE CHECKS", "TEST METHOD"],
    header: "Stage 02 — Plan the slice",
    subHeader: "Illustrative artifact structure. Not a live client deliverable.",
    artifactTitle: "Architecture & interface contract",
    tokens: [
      { label: "contract", value: "inputs_and_errors" },
      { label: "test_target", value: "labeled_only" },
    ],
    bodyLines: [
      "Endpoints, field owners, error cases, and device coverage are specified before code is written.",
      "Any latency or throughput figure in a test plan stays labeled as a target with its test method.",
    ],
    web3Line:
      "Labeled Web3 option: information architecture or interface contract written separately for the named Web3 slice.",
  },
  {
    key: "build",
    tabLabel: "03 Build",
    badges: ["INSIDE BOUNDARY", "RETESTABLE", "NO SILENT DRIFT"],
    header: "Stage 03 — Build what was accepted",
    subHeader: "Illustrative artifact structure. Not a live client deliverable.",
    artifactTitle: "Agreed implementation & test notes",
    tokens: [
      { label: "platform", value: "web_api_mobile" },
      { label: "store_account", value: "client_owned" },
    ],
    bodyLines: [
      "Engineering implements the workflows, roles, and integrations named in the accepted scope.",
      "Mobile builds are prepared for submission from an app store account your organization controls.",
    ],
    web3Line:
      "Labeled Web3 option: only the agreed public site, documentation hub, or integration tooling is built.",
  },
  {
    key: "handover",
    tabLabel: "04 Handover",
    badges: ["STAGED RELEASE", "MONITORING OWNER", "OPEN LIMITS"],
    header: "Stage 04 — Hand over the operating picture",
    subHeader: "Illustrative artifact structure. Not a live client deliverable.",
    artifactTitle: "Deployment & monitoring checklist",
    tokens: [
      { label: "alert_owner", value: "named_responder" },
      { label: "open_items", value: "explicit_list" },
    ],
    bodyLines: [
      "Environments, staged release steps, monitoring checks, and known limitations are documented with a named owner.",
      "Operational checklists name who watches the system; they are not an uptime commitment.",
    ],
    web3Line:
      "Labeled Web3 option: handover notes cover how the team updates docs or maintains the integration.",
  },
];

export function HeroScopeWorkbench() {
  const [activeStage, setActiveStage] = useState<StageKey>("frame");
  const [includeWeb3Slice, setIncludeWeb3Slice] = useState<boolean>(false);

  const stage = STAGES.find((s) => s.key === activeStage) ?? STAGES[0];

  return (
    <div className="rounded-3xl border border-espresso-border bg-espresso p-5 text-[#F7F3EC] shadow-xl sm:p-6">
      {/* Eyebrow & subtitle matching Mailwright's dark interactive panel */}
      <div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-label">
          Explanatory illustration
        </p>
        <p className="mt-1 text-xs text-[#B7ADA2]">
          Interactive scope walkthrough. Nothing here is a live client project.
        </p>
      </div>

      {/* Stage selector pills */}
      <div
        role="tablist"
        aria-label="Engineering stages"
        className="mt-4 flex flex-wrap gap-2"
      >
        {STAGES.map((item) => {
          const selected = item.key === activeStage;
          return (
            <button
              key={item.key}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setActiveStage(item.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selected
                  ? "bg-white text-espresso"
                  : "border border-espresso-border bg-espresso-card text-[#D6CEC5] hover:border-[#52463B] hover:text-white"
              }`}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Status pills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {stage.badges.map((badge, idx) => (
          <span
            key={badge}
            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide ${
              idx === stage.badges.length - 1
                ? "bg-white text-espresso"
                : "border border-espresso-border bg-[#26201B] text-[#B7ADA2]"
            }`}
          >
            {badge}
          </span>
        ))}
      </div>

      {/* Inner dark specification card */}
      <div className="mt-4 rounded-2xl border border-espresso-border bg-espresso-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-white">{stage.header}</p>
            <p className="mt-0.5 font-mono text-[11px] text-amber-label">
              {stage.subHeader}
            </p>
          </div>
        </div>

        <div className="mt-3.5 border-t border-espresso-border pt-3.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#9A8F84]">
            {stage.artifactTitle}
          </p>

          <div className="mt-2.5 flex flex-wrap gap-2">
            {stage.tokens.map((tok) => (
              <span
                key={tok.label}
                className="inline-flex items-center gap-1.5 text-xs text-[#D6CEC5]"
              >
                <span className="text-[#9A8F84]">{tok.label}:</span>
                <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-espresso">
                  {tok.value}
                </span>
              </span>
            ))}
          </div>

          <div className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#E7E0D7]">
            {stage.bodyLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          {includeWeb3Slice && (
            <div className="mt-3.5 rounded-xl border border-amber-label/40 bg-[#2A221B] p-3 text-xs leading-relaxed text-[#F2E6DA]">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-label">
                Named boundary active ·{" "}
              </span>
              {stage.web3Line}
            </div>
          )}
        </div>
      </div>

      {/* Scope mode toggle + CTAs */}
      <div className="mt-4">
        <p className="text-xs font-medium text-[#D6CEC5]">
          Preview scope boundary option
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIncludeWeb3Slice(false)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              !includeWeb3Slice
                ? "border border-white/80 bg-white/10 text-white"
                : "border border-espresso-border text-[#B7ADA2] hover:border-[#52463B]"
            }`}
          >
            Core software &amp; cloud
          </button>
          <button
            type="button"
            onClick={() => setIncludeWeb3Slice(true)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              includeWeb3Slice
                ? "border border-amber-label bg-amber-label/15 text-amber-label"
                : "border border-espresso-border text-[#B7ADA2] hover:border-[#52463B]"
            }`}
          >
            + Labeled Web3 slice
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-espresso-border pt-4">
          <Link
            href="/contact/"
            className="rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-terracotta-hover"
          >
            Discuss a build
          </Link>
          <Link
            href="/work/"
            className="rounded-full border border-espresso-border bg-espresso-card px-4 py-2 text-xs font-medium text-[#E7E0D7] transition-colors hover:border-[#52463B] hover:text-white"
          >
            See illustrative scenario
          </Link>
        </div>
      </div>
    </div>
  );
}
