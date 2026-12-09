import Link from "next/link";
import { formatNumber } from "@/lib/format";
import type { DerivedAuditData } from "@/lib/types";
import { GlossaryText } from "./GlossaryText";

export function WhatHappensNextSection({ data }: { data: DerivedAuditData }) {
  const { summary } = data;

  const steps = [
    {
      num: "01",
      title: "Fixing live Bills before they become law",
      body: "For Bills still moving through the House of Lords, most defects here need only a one-line Government technical amendment at Committee, Report, or Third Reading. For a printing swap like HL Bill 65, parliamentary clerks can issue a printing correction directly.",
    },
    {
      num: "02",
      title: "Cleaning up Acts already in force",
      body: "Once an Act is on the statute book, departments can patch broken cross-references in the next related Bill, a Finance Act technical clause, or a Law Commission clean-up Bill. Meanwhile, flagging them publicly helps lawyers and regulators spot ambiguities early.",
    },
    {
      num: "03",
      title: "Checking a finding or reporting a correction",
      body: "Every entry links straight to the live official wording on legislation.gov.uk or the current Parliamentary Bill PDF. If an amendment has since been agreed, a correction slip published, or a reading disputed, researchers and readers can verify the exact citation in seconds using the copy-citation button.",
    },
  ];

  return (
    <section
      id="what-happens-next"
      className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--paper)] py-16 sm:py-20"
    >
      <div className="valyu-container">
        <div className="mb-10 max-w-[700px]">
          <div className="valyu-eyebrow mb-3">Action &amp; Open Data</div>
          <h2 className="valyu-serif text-[34px] text-[var(--ink)] sm:text-[40px]">
            What happens next.
          </h2>
          <p className="mt-3 text-[16px] leading-[1.58] text-[var(--body)]">
            These errors are fixable. Most live-Bill mistakes can be corrected before Royal Assent
            in minutes once spotted, and the complete dataset is downloadable in the Explorer for
            lawyers, journalists, and parliamentary researchers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] lg:grid-cols-3">
          {steps.map((step) => (
            <div key={step.num} className="bg-[var(--paper)] p-6 sm:p-7">
              <div className="valyu-mono mb-3 text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                {step.num}
              </div>
              <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                {step.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[var(--body)]">
                <GlossaryText text={step.body} />
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-6 border border-[var(--line)] bg-[var(--surface-1)] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-[600px]">
            <div className="valyu-mono mb-1.5 text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
              Open dataset for researchers
            </div>
            <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
              Download all {formatNumber(summary.totalFindings)} verified findings.
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[var(--body)]">
              Filter by track, problem type, Bill, or verdict and export CSV or JSON directly from
              the Explorer.
            </p>
          </div>

          <Link href="/explore" className="v-btn-primary shrink-0">
            Open Explorer &amp; download →
          </Link>
        </div>
      </div>
    </section>
  );
}
