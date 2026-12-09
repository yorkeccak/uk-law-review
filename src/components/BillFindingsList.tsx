"use client";

import Link from "next/link";
import { useState } from "react";
import {
  formatKind,
  formatScore,
  getOneLineWhyItMatters,
  getShortHeadline,
} from "@/lib/format";
import type { Finding } from "@/lib/types";
import { FinalReviewBadge, SeverityBadge, VerdictBadge } from "./ReviewBadge";

export function BillFindingsList({
  findings,
  strongCount,
  moderateCount,
  slipCount,
}: {
  findings: Finding[];
  strongCount: number;
  moderateCount: number;
  slipCount: number;
}) {
  const [kindFilter, setKindFilter] = useState<"all" | "strong" | "moderate" | "slip">("all");

  const visible =
    kindFilter === "all" ? findings : findings.filter((f) => f.kind === kindFilter);

  const tabs = [
    { id: "all" as const, label: `All (${findings.length})` },
    { id: "strong" as const, label: `Strong (${strongCount})` },
    { id: "moderate" as const, label: `Moderate (${moderateCount})` },
    { id: "slip" as const, label: `Minor slip (${slipCount})` },
  ];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter Bill errors by severity"
          className="inline-flex flex-wrap border border-[var(--line)] bg-[var(--surface-1)]"
        >
          {tabs.map((tab) => {
            const active = kindFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setKindFilter(tab.id)}
                className={
                  active
                    ? "valyu-mono bg-[var(--plum)] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.06em] text-white"
                    : "valyu-mono px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--slate)] hover:text-[var(--plum)]"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="valyu-mono text-[11.5px] text-[var(--muted)]">
          Ordered strongest first
        </span>
      </div>

      {visible.length === 0 ? (
        <div className="border border-[var(--line)] bg-[var(--surface-1)] p-8 text-center text-[15px] text-[var(--body)]">
          No defects in this category for this Bill.
        </div>
      ) : (
        <div className="divide-y divide-[var(--line-soft)] border border-[var(--line)] bg-[var(--paper)]">
          {visible.map((finding, idx) => {
            const headline = getShortHeadline(finding);
            const why = getOneLineWhyItMatters(finding);
            return (
              <article
                key={finding.id}
                className="p-5 transition-colors hover:bg-[var(--surface-1)] sm:p-6"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="valyu-mono mr-1 text-[11px] text-[var(--muted)]">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <SeverityBadge finding={finding} />
                    <span
                      className={
                        finding.kind === "strong"
                          ? "valyu-mono border border-[var(--plum-100)] bg-[var(--plum-50)] px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--plum)]"
                          : "valyu-mono border border-[var(--line)] bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--slate)]"
                      }
                    >
                      {formatKind(finding.kind)}
                    </span>
                    <VerdictBadge verdict={finding.verdict} />
                    <FinalReviewBadge status={finding.final_review} />
                  </div>
                  <span className="valyu-mono text-[11px] text-[var(--muted)]">
                    Score {formatScore(finding.score)}/10
                  </span>
                </div>

                <div className="valyu-mono mb-1.5 text-[12px] text-[var(--muted)]">
                  {finding.provision}
                </div>

                <h2 className="text-[18px] font-semibold leading-[1.35] text-[var(--ink)]">
                  <Link
                    href={`/findings/${finding.id}`}
                    className="text-[var(--ink)] hover:text-[var(--plum)] hover:underline"
                  >
                    {headline}
                  </Link>
                </h2>

                <p className="mt-2 text-[14.5px] leading-[1.58] text-[var(--body)]">{why}</p>

                {finding.fix && (
                  <div className="mt-3 border-l-2 border-l-[var(--plum)] bg-[var(--surface-1)] px-3.5 py-2 text-[13.5px] text-[var(--slate)]">
                    <span className="valyu-mono mr-2 text-[10.5px] uppercase tracking-[0.06em] text-[var(--plum)]">
                      Suggested fix:
                    </span>
                    {finding.fix}
                  </div>
                )}

                <div className="mt-4">
                  <Link
                    href={`/findings/${finding.id}`}
                    className="valyu-mono text-[12px] font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
                  >
                    Read full finding &amp; exact Bill text →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
