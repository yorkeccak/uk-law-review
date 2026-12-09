import { formatNumber } from "@/lib/format";
import type { DerivedAuditData } from "@/lib/types";

export function HeadlineMetricsBand({ data }: { data: DerivedAuditData }) {
  const { stats, summary } = data;

  const metrics = [
    {
      value: formatNumber(summary.lawInForceConfirmed),
      label: "confirmed errors in active UK law",
      detail: `Across ${formatNumber(summary.distinctLawInstruments)} Acts and Statutory Instruments, re-checked live`,
    },
    {
      value: formatNumber(summary.liveBillTotal),
      label: `errors found in ${formatNumber(stats.bills.bills_linted)} live Bills`,
      detail: `${formatNumber(summary.liveBillStrong)} strong defects caught before Royal Assent across ${formatNumber(stats.bills.instructions_checked)} instructions`,
    },
    {
      value: stats.final_review
        ? `${formatNumber(stats.final_review.survived)}/${formatNumber(stats.final_review.reviewed)}`
        : `${formatNumber(summary.survivedCount)}`,
      label: "survived two independent reviews",
      detail: stats.final_review
        ? `${formatNumber(stats.final_review.fixed_or_known)} flagged as already fixed or publicly noted`
        : "Top findings subjected to adversarial legal and status verification",
    },
  ];

  return (
    <section aria-label="Headline audit numbers" className="bg-[#17141A] text-white">
      <div className="valyu-container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#2C2830]">
          {metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"}
            >
              <div className="valyu-serif text-[48px] font-semibold leading-[0.95] tracking-[-0.04em] text-[#C7E04A] sm:text-[56px]">
                {metric.value}
              </div>
              <div className="mt-3 text-[16px] font-semibold text-white">{metric.label}</div>
              <p className="mt-1.5 text-[14px] leading-[1.45] text-[#CBC8D0]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
