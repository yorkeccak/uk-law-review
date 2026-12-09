"use client";

import { useState } from "react";
import {
  describeSeverity,
  formatInstrumentCode,
  formatMethod,
  formatScore,
  getDisplayHeadline,
  getWhyItMatters,
} from "@/lib/format";
import type { Finding } from "@/lib/types";
import { CopyCitationButton } from "./CopyCitationButton";
import { GlossaryText } from "./GlossaryText";
import {
  ConfidenceLadder,
  FinalReviewBadge,
  KindBadge,
  SeverityBadge,
  TrackTag,
} from "./ReviewBadge";

function TopFindingCard({ finding }: { finding: Finding }) {
  const [lawyerOpen, setLawyerOpen] = useState(false);
  const headline = getDisplayHeadline(finding);
  const whyItMatters = getWhyItMatters(finding);
  const severity = describeSeverity(finding);
  const officialUrl = finding.bill_text_url || finding.url;

  return (
    <article className="flex flex-col border border-[var(--line)] bg-[var(--paper)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-soft)] bg-[var(--surface-1)] px-5 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <SeverityBadge finding={finding} />
          <FinalReviewBadge status={finding.final_review} />
          <KindBadge kind={finding.kind} track={finding.track} />
          <TrackTag finding={finding} />
        </div>
        {officialUrl && (
          <a
            href={officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="valyu-mono text-[11.5px] font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
          >
            {finding.track === "live-bill" ? "Bill PDF ↗" : "legislation.gov.uk ↗"}
          </a>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="valyu-mono mb-1.5 text-[11.5px] text-[var(--muted)]">
          {finding.track === "live-bill"
            ? finding.bill || "Parliamentary Bill"
            : `${formatInstrumentCode(finding.instrument)} · ${formatMethod(finding.method)}`}
        </div>

        <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--ink)]">
          {finding.provision}
        </h3>

        <p className="mt-2 text-[12.5px] text-[var(--plum-muted)]">{severity.explanation}</p>

        {/* 1. In plain English */}
        <div className="mt-4 border-t border-[var(--line-soft)] pt-4">
          <div className="valyu-mono mb-1.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
            In plain English
          </div>
          <p className="text-[15.5px] leading-[1.6] text-[var(--ink)]">
            <GlossaryText text={headline} />
          </p>
        </div>

        {/* 2. Why it matters */}
        <div className="mt-4">
          <div className="valyu-mono mb-1.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
            Why it matters
          </div>
          <p className="text-[14.5px] leading-[1.6] text-[var(--body)]">
            <GlossaryText text={whyItMatters} />
          </p>
        </div>

        {/* 3. How sure are we ladder */}
        <div className="mt-5 border-t border-[var(--line-soft)] pt-4">
          <ConfidenceLadder finding={finding} />
        </div>

        {/* 4. Collapsed For lawyers drawer */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line-soft)] pt-4">
            <button
              type="button"
              onClick={() => setLawyerOpen((prev) => !prev)}
              aria-expanded={lawyerOpen}
              className="valyu-mono inline-flex items-center gap-1.5 border border-[var(--line)] bg-[var(--surface-1)] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--plum)] transition-colors hover:border-[var(--plum)]"
            >
              {lawyerOpen ? "Hide legal details ⌃" : "For lawyers: exact text & analysis ⌄"}
            </button>
            <CopyCitationButton finding={finding} compact />
          </div>

          {lawyerOpen && (
            <div className="mt-4 space-y-4 border border-[var(--line)] bg-[var(--surface-1)] p-4 text-[13.5px]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-soft)] pb-2">
                <span className="valyu-mono text-[11px] text-[var(--muted)]">
                  ID: {finding.id} · Score {formatScore(finding.score)}/10
                </span>
                {officialUrl && (
                  <a
                    href={officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="valyu-mono text-[11px] text-[var(--plum)] underline"
                  >
                    Open official source ↗
                  </a>
                )}
              </div>

              <div className="border border-[var(--line-softer)] border-l-[3px] border-l-[var(--plum)] bg-[var(--paper)] p-3.5">
                <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                  Exact live wording
                </div>
                <p className="valyu-mono text-[12px] leading-[1.6] text-[var(--ink)]">
                  {finding.quote}
                </p>
              </div>

              {finding.other && (
                <div className="border border-[var(--line-softer)] bg-[var(--paper)] p-3.5">
                  <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    Conflicting / target provision
                  </div>
                  <p className="valyu-mono text-[12px] leading-[1.6] text-[var(--body)]">
                    {finding.other}
                  </p>
                </div>
              )}

              {finding.fix && (
                <div className="border border-[var(--plum-100)] bg-[var(--plum-50)] p-3.5">
                  <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
                    Proposed amendment / fix
                  </div>
                  <p className="leading-[1.55] text-[var(--ink)]">{finding.fix}</p>
                </div>
              )}

              {finding.origin && (
                <div>
                  <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    Introduced by
                  </div>
                  <p className="leading-[1.58] text-[var(--body)]">
                    <GlossaryText text={finding.origin} />
                  </p>
                </div>
              )}

              {finding.status_note && (
                <div>
                  <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                    Current status
                  </div>
                  <p className="leading-[1.58] text-[var(--ink)]">
                    <GlossaryText text={finding.status_note} />
                  </p>
                </div>
              )}

              <div>
                <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  Verifier analysis
                </div>
                <p className="whitespace-pre-line leading-[1.6] text-[var(--body)]">
                  <GlossaryText text={finding.analysis} />
                </p>
              </div>

              {finding.already_flagged && (
                <div>
                  <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    Editorial flag check
                  </div>
                  <p className="leading-[1.55] text-[var(--body)]">{finding.already_flagged}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function TopFindings({ findings }: { findings: Finding[] }) {
  const [filter, setFilter] = useState<"all" | "law-in-force" | "live-bill">("all");

  if (findings.length === 0) {
    return null;
  }

  const visible =
    filter === "all" ? findings : findings.filter((item) => item.track === filter);

  const lawCount = findings.filter((f) => f.track === "law-in-force").length;
  const billCount = findings.filter((f) => f.track === "live-bill").length;

  return (
    <section
      id="top-findings"
      className="scroll-mt-28 border-b border-[var(--line)] bg-[var(--paper)] py-20"
    >
      <div className="valyu-container">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <div className="valyu-eyebrow mb-3">Active Findings</div>
            <h2 className="valyu-serif text-[36px] text-[var(--ink)] sm:text-[44px]">
              Errors in laws that apply today.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.58] text-[var(--body)]">
              Our highest-consequence unresolved findings, excluding items already fixed or publicly
              noted. Each card starts in plain English; open &ldquo;For lawyers&rdquo; for verbatim
              statutory quotes, analysis, and one-click citations.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter top findings by track"
            className="inline-flex border border-[var(--line)] bg-[var(--surface-1)]"
          >
            {[
              { id: "all" as const, label: `All (${findings.length})` },
              { id: "law-in-force" as const, label: `Active laws (${lawCount})` },
              { id: "live-bill" as const, label: `Live Bills (${billCount})` },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={
                    active
                      ? "valyu-mono bg-[var(--plum)] px-3.5 py-2 text-[11.5px] font-medium uppercase tracking-[0.06em] text-white"
                      : "valyu-mono px-3.5 py-2 text-[11.5px] font-medium uppercase tracking-[0.06em] text-[var(--slate)] hover:text-[var(--plum)]"
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Legal context callout: purposive reading / Inco Europe */}
        <div className="mb-10 border border-[var(--line-plum)] border-l-[3px] border-l-[var(--plum)] bg-[var(--surface-2)] px-6 py-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
            <span className="valyu-mono shrink-0 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--plum)]">
              Keep in mind
            </span>
            <p className="text-[14.5px] leading-[1.58] text-[var(--slate)]">
              <GlossaryText text="UK judges can often rescue an obvious typo through purposive construction (under the Inco Europe rule). Most of these errors mean the law on the page is wrong and invites legal argument, not that the whole rule is void." />
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visible.map((finding) => (
            <TopFindingCard key={finding.id} finding={finding} />
          ))}
        </div>
      </div>
    </section>
  );
}
