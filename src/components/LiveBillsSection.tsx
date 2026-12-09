"use client";

import { useState } from "react";
import {
  formatKind,
  formatNumber,
  formatScore,
  getDisplayHeadline,
  getWhyItMatters,
} from "@/lib/format";
import type { BillGroup, Finding } from "@/lib/types";
import { CopyCitationButton } from "./CopyCitationButton";
import { GlossaryText } from "./GlossaryText";
import {
  ConfidenceLadder,
  FinalReviewBadge,
  SeverityBadge,
  VerdictBadge,
} from "./ReviewBadge";

function BillFindingRow({ finding }: { finding: Finding }) {
  const [open, setOpen] = useState(
    finding.score >= 8 && finding.final_review !== "fixed-or-known"
  );
  const [lawyerOpen, setLawyerOpen] = useState(false);
  const isFixed = finding.final_review === "fixed-or-known";
  const headline = getDisplayHeadline(finding);
  const whyItMatters = getWhyItMatters(finding);

  return (
    <div
      className={
        isFixed
          ? "border-b border-[var(--line-soft)] bg-[var(--surface-1)]/60 last:border-b-0"
          : "border-b border-[var(--line-soft)] bg-[var(--paper)] last:border-b-0"
      }
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--surface-1)] sm:px-6"
      >
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            <SeverityBadge finding={finding} />
            <span
              className={
                finding.kind === "strong"
                  ? "valyu-mono border border-[var(--plum-100)] bg-[var(--plum-50)] px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--plum)]"
                  : "valyu-mono border border-[var(--line)] bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--slate)]"
              }
            >
              {formatKind(finding.kind)}
            </span>
            <FinalReviewBadge status={finding.final_review} />
            <VerdictBadge verdict={finding.verdict} />
          </div>
          <div className="text-[15.5px] font-semibold leading-[1.35] text-[var(--ink)]">
            {finding.provision}
          </div>
          <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[var(--body)]">{headline}</p>
        </div>

        <span
          aria-hidden="true"
          className="valyu-mono mt-1 shrink-0 text-[12px] text-[var(--plum-muted)]"
        >
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="border-t border-[var(--line-soft)] bg-[var(--surface-1)] px-5 py-5 sm:px-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="space-y-4">
              <div>
                <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
                  In plain English
                </div>
                <p className="text-[14.5px] leading-[1.6] text-[var(--ink)]">
                  <GlossaryText text={headline} />
                </p>
              </div>

              <div>
                <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  Why it matters
                </div>
                <p className="text-[14.5px] leading-[1.6] text-[var(--body)]">
                  <GlossaryText text={whyItMatters} />
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {finding.fix && (
                <div className="border border-[var(--plum-100)] bg-[var(--plum-50)] p-4">
                  <div className="valyu-mono mb-1.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
                    One-line fix before passage
                  </div>
                  <p className="text-[14px] leading-[1.55] text-[var(--ink)]">{finding.fix}</p>
                </div>
              )}

              {finding.status_note && (
                <div>
                  <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                    Current parliamentary status
                  </div>
                  <p className="text-[14px] leading-[1.58] text-[var(--ink)]">
                    <GlossaryText text={finding.status_note} />
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 border-t border-[var(--line-soft)] pt-4">
            <ConfidenceLadder finding={finding} />
          </div>

          {/* Collapsed For lawyers section */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-soft)] pt-4">
            <button
              type="button"
              onClick={() => setLawyerOpen((prev) => !prev)}
              aria-expanded={lawyerOpen}
              className="valyu-mono inline-flex items-center gap-1.5 border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--plum)] hover:border-[var(--plum)]"
            >
              {lawyerOpen ? "Hide legal quotes & analysis ⌃" : "For lawyers: exact quotes & analysis ⌄"}
            </button>
            <div className="flex items-center gap-2.5">
              <span className="valyu-mono text-[11px] text-[var(--muted)]">
                Score {formatScore(finding.score)}/10
              </span>
              <CopyCitationButton finding={finding} compact />
            </div>
          </div>

          {lawyerOpen && (
            <div className="mt-4 grid grid-cols-1 gap-4 border border-[var(--line)] bg-[var(--paper)] p-4 lg:grid-cols-2">
              <div>
                <div className="valyu-mono mb-1.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                  Bill text &amp; live statute quote
                </div>
                <p className="valyu-mono text-[12px] leading-[1.6] text-[var(--ink)]">
                  {finding.quote}
                </p>
              </div>
              <div>
                <div className="valyu-mono mb-1.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  Verifier analysis
                </div>
                <p className="whitespace-pre-line text-[13.5px] leading-[1.6] text-[var(--body)]">
                  <GlossaryText text={finding.analysis} />
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function LiveBillsSection({
  billGroups,
  instructionsChecked,
}: {
  billGroups: BillGroup[];
  instructionsChecked: number;
}) {
  const [selectedBill, setSelectedBill] = useState<string>(billGroups[0]?.bill ?? "all");

  if (billGroups.length === 0) {
    return null;
  }

  const totalBillFindings = billGroups.reduce((acc, g) => acc + g.findings.length, 0);
  const totalStrong = billGroups.reduce((acc, g) => acc + g.strongCount, 0);
  const visibleGroups =
    selectedBill === "all"
      ? billGroups
      : billGroups.filter((group) => group.bill === selectedBill);

  return (
    <section
      id="live-bills"
      className="scroll-mt-28 border-b border-[var(--line)] bg-[var(--surface-3)] py-20"
    >
      <div className="valyu-container">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <div className="valyu-eyebrow mb-3">Before Laws Become Final</div>
            <h2 className="valyu-serif text-[36px] text-[var(--ink)] sm:text-[44px]">
              Errors in laws Parliament is passing right now.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.58] text-[var(--body)]">
              <GlossaryText
                text={`Once a Bill becomes an Act, fixing a mistake takes new legislation or court action. Checking ${formatNumber(instructionsChecked)} editing instructions across ${formatNumber(billGroups.length)} live Government Bills found ${formatNumber(totalBillFindings)} verified issues (${formatNumber(totalStrong)} strong) while MPs and peers can still fix them with a simple amendment.`}
              />
            </p>
          </div>
          <div className="valyu-mono border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-[12px] text-[var(--slate)]">
            <span className="font-medium text-[var(--plum)]">{formatNumber(totalStrong)} strong</span>{" "}
            · {formatNumber(totalBillFindings)} total across {formatNumber(billGroups.length)} Bills
          </div>
        </div>

        {/* Bill selector grid */}
        <div
          role="tablist"
          aria-label="Select a Parliamentary Bill"
          className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          {billGroups.map((group) => {
            const active = selectedBill === group.bill;
            return (
              <button
                key={group.bill}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedBill(group.bill)}
                className={
                  active
                    ? "flex flex-col justify-between border border-[var(--plum)] bg-[#3C1F35] p-4 text-left text-white transition-colors"
                    : "flex flex-col justify-between border border-[var(--line)] bg-[var(--paper)] p-4 text-left text-[var(--ink)] transition-colors hover:border-[var(--plum)]"
                }
              >
                <div className="text-[14.5px] font-semibold leading-[1.3]">{group.bill}</div>
                <div className="mt-3 flex items-center justify-between">
                  <span
                    className={
                      active
                        ? "valyu-mono text-[11px] text-[#C7E04A]"
                        : "valyu-mono text-[11px] text-[var(--plum)]"
                    }
                  >
                    {group.strongCount} strong
                  </span>
                  <span
                    className={
                      active
                        ? "valyu-mono text-[11px] text-[#CBC8D0]"
                        : "valyu-mono text-[11px] text-[var(--muted)]"
                    }
                  >
                    {group.findings.length} total
                  </span>
                </div>
              </button>
            );
          })}

          <button
            type="button"
            role="tab"
            aria-selected={selectedBill === "all"}
            onClick={() => setSelectedBill("all")}
            className={
              selectedBill === "all"
                ? "flex flex-col justify-between border border-[var(--plum)] bg-[#3C1F35] p-4 text-left text-white transition-colors"
                : "flex flex-col justify-between border border-[var(--line)] bg-[var(--paper)] p-4 text-left text-[var(--ink)] transition-colors hover:border-[var(--plum)]"
            }
          >
            <div className="text-[14.5px] font-semibold leading-[1.3]">All live Bills</div>
            <div className="mt-3 flex items-center justify-between">
              <span
                className={
                  selectedBill === "all"
                    ? "valyu-mono text-[11px] text-[#C7E04A]"
                    : "valyu-mono text-[11px] text-[var(--plum)]"
                }
              >
                {totalStrong} strong
              </span>
              <span
                className={
                  selectedBill === "all"
                    ? "valyu-mono text-[11px] text-[#CBC8D0]"
                    : "valyu-mono text-[11px] text-[var(--muted)]"
                }
              >
                {totalBillFindings} total
              </span>
            </div>
          </button>
        </div>

        {/* Active Bill dossiers */}
        <div className="space-y-8">
          {visibleGroups.map((group) => (
            <div key={group.bill} className="border border-[var(--line)] bg-[var(--paper)]">
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--line)] bg-[var(--surface-1)] px-6 py-5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                      {group.bill}
                    </h3>
                    <span className="valyu-mono border border-[var(--plum-100)] bg-[var(--plum-50)] px-2 py-0.5 text-[11px] uppercase tracking-[0.06em] text-[var(--plum)]">
                      {group.strongCount} strong · {group.moderateCount} moderate · {group.slipCount}{" "}
                      slip
                    </span>
                  </div>
                  {group.stage && (
                    <p className="valyu-mono mt-1.5 text-[12px] text-[var(--muted)]">
                      {group.stage}
                    </p>
                  )}
                </div>

                {group.textUrl && (
                  <a
                    href={group.textUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v-btn-secondary shrink-0 px-4 py-2.5 text-[13px]"
                  >
                    Official Bill text ↗
                  </a>
                )}
              </div>

              <div>
                {group.findings.map((finding) => (
                  <BillFindingRow key={finding.id} finding={finding} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
