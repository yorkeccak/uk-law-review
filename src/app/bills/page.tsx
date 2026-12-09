import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { loadAuditData } from "@/lib/data";
import { formatNumber, getShortHeadline } from "@/lib/format";

export const metadata: Metadata = {
  title: "Bills in Parliament",
  description:
    "Drafting errors found across 13 Government Bills currently before Parliament, still fixable before Royal Assent.",
};

export default function BillsIndexPage() {
  const data = loadAuditData();
  const { billGroups, stats, summary } = data;

  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Bills in Parliament" }]} />

      <PageHeader
        eyebrow="Before Laws Become Final"
        title="Bills in Parliament."
        intro={`We checked ${formatNumber(stats.bills.instructions_checked)} amending instructions across ${formatNumber(billGroups.length)} live Government Bills and found ${formatNumber(summary.liveBillTotal)} verified errors that MPs and peers can still fix before Royal Assent.`}
        aside={
          <div className="valyu-mono border border-[var(--line)] bg-[var(--surface-1)] px-4 py-3 text-[12px] text-[var(--slate)]">
            <span className="font-semibold text-[var(--plum)]">
              {formatNumber(summary.liveBillStrong)} strong
            </span>{" "}
            · {formatNumber(summary.liveBillModerate)} moderate ·{" "}
            {formatNumber(summary.liveBillSlip)} slip
          </div>
        }
      />

      <section className="bg-[var(--surface-3)] py-10 sm:py-12">
        <div className="valyu-container">
          <div className="border border-[var(--line)] bg-[var(--paper)]">
            <div className="hidden grid-cols-[1fr_92px_92px_92px_84px_124px] gap-4 border-b border-[var(--line)] bg-[var(--surface-2)] px-6 py-3 lg:grid">
              <span className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Bill &amp; parliamentary stage
              </span>
              <span className="valyu-mono text-right text-[11px] uppercase tracking-[0.08em] text-[var(--plum)]">
                Strong
              </span>
              <span className="valyu-mono text-right text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Moderate
              </span>
              <span className="valyu-mono text-right text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Slip
              </span>
              <span className="valyu-mono text-right text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Total
              </span>
              <span className="sr-only">Open</span>
            </div>

            <div className="divide-y divide-[var(--line-soft)]">
              {billGroups.map((group) => {
                const topError = group.findings[0];
                return (
                  <div
                    key={group.slug}
                    className="grid grid-cols-1 items-center gap-4 px-5 py-5 transition-colors hover:bg-[var(--surface-1)] sm:px-6 lg:grid-cols-[1fr_92px_92px_92px_84px_124px]"
                  >
                    <div className="min-w-0">
                      <h2 className="text-[19px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                        <Link
                          href={`/bills/${group.slug}`}
                          className="text-[var(--ink)] hover:text-[var(--plum)] hover:underline"
                        >
                          {group.bill}
                        </Link>
                      </h2>
                      {group.stage && (
                        <div className="valyu-mono mt-1 text-[12px] text-[var(--muted)]">
                          {group.stage}
                        </div>
                      )}
                      {topError && (
                        <p className="mt-2 line-clamp-1 text-[14px] text-[var(--body)]">
                          <span className="valyu-mono mr-1.5 text-[10.5px] uppercase tracking-[0.06em] text-[var(--plum-muted)]">
                            Top issue:
                          </span>
                          <Link
                            href={`/findings/${topError.id}`}
                            className="hover:text-[var(--plum)] hover:underline"
                          >
                            {getShortHeadline(topError)}
                          </Link>
                        </p>
                      )}
                    </div>

                    {/* Counts on mobile */}
                    <div className="flex flex-wrap items-center gap-2 lg:hidden">
                      <span className="valyu-mono border border-[var(--plum-100)] bg-[var(--plum-50)] px-2 py-0.5 text-[11px] font-medium text-[var(--plum)]">
                        {group.strongCount} strong
                      </span>
                      <span className="valyu-mono border border-[var(--line)] bg-[var(--surface-2)] px-2 py-0.5 text-[11px] text-[var(--slate)]">
                        {group.moderateCount} moderate
                      </span>
                      <span className="valyu-mono border border-[var(--line)] bg-[var(--surface-2)] px-2 py-0.5 text-[11px] text-[var(--muted)]">
                        {group.slipCount} slip
                      </span>
                      <span className="valyu-mono text-[11px] font-medium text-[var(--ink)]">
                        ({group.findings.length} total)
                      </span>
                    </div>

                    {/* Counts on desktop */}
                    <div className="valyu-mono hidden text-right text-[15px] font-semibold text-[var(--plum)] lg:block">
                      {group.strongCount}
                    </div>
                    <div className="valyu-mono hidden text-right text-[14px] text-[var(--slate)] lg:block">
                      {group.moderateCount}
                    </div>
                    <div className="valyu-mono hidden text-right text-[14px] text-[var(--muted)] lg:block">
                      {group.slipCount}
                    </div>
                    <div className="valyu-mono hidden text-right text-[15px] font-semibold text-[var(--ink)] lg:block">
                      {group.findings.length}
                    </div>

                    <div className="flex items-center justify-start lg:justify-end">
                      <Link
                        href={`/bills/${group.slug}`}
                        className="valyu-mono border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--plum)] transition-colors hover:border-[var(--plum)]"
                      >
                        View errors →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
