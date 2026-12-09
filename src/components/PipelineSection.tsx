import { formatCompactNumber, formatNumber } from "@/lib/format";
import type { DerivedAuditData } from "@/lib/types";

export function PipelineSection({ data }: { data: DerivedAuditData }) {
  const { stats, summary } = data;

  const stages = [
    {
      step: "01",
      title: "UK statute corpus",
      metric: formatNumber(stats.corpus.provisions_scanned),
      unit: "provisions",
      detail: `${formatNumber(stats.corpus.instruments)} instruments from legislation.gov.uk (via i.AI Lex bulk export and Lexifina UK mirror).`,
    },
    {
      step: "02",
      title: "Mechanical detectors",
      metric: formatNumber(stats.detectors.raw_flags),
      unit: "raw flags",
      detail: `${formatNumber(stats.detectors.dangling_reference_flags)} dangling-reference flags narrowed to ${formatNumber(stats.detectors.exception_shaped)} exception-shaped clauses, ${formatNumber(stats.detectors.exception_checked)} checked, ${formatNumber(stats.detectors.exception_confirmed)} confirmed.`,
    },
    {
      step: "03",
      title: "Automated reading agents",
      metric: formatNumber(stats.swarm.reader_agents),
      unit: "agents",
      detail: `Read ${formatNumber(stats.swarm.chunks)} slices across ${formatNumber(stats.swarm.statutes_read)} major statutes, plus ${formatNumber(stats.bills.instructions_checked)} amending instructions in ${formatNumber(stats.bills.bills_linted)} live Government Bills.`,
    },
    {
      step: "04",
      title: "Sceptical second reader",
      metric: formatNumber(stats.swarm.skeptic_survivors),
      unit: "statute survivors",
      detail: "A second reading pass actively tried to refute each candidate defect, discarding false positives, implied savings, and repealed text.",
    },
    {
      step: "05",
      title: "Live legislation check",
      metric: formatNumber(summary.totalFindings),
      unit: "verified findings",
      detail: `Every survivor re-checked against live legislation.gov.uk or current Parliamentary Bill prints (${formatNumber(stats.swarm.confirmed)} statute-read, ${formatNumber(stats.detectors.exception_confirmed)} detector, ${formatNumber(stats.bills.confirmed_errors)} live-bill).`,
    },
    ...(stats.final_review
      ? [
          {
            step: "06",
            title: "Final adversarial review",
            metric: `${formatNumber(stats.final_review.survived)}/${formatNumber(stats.final_review.reviewed)}`,
            unit: "survived",
            detail: `${stats.final_review.method.charAt(0).toUpperCase()}${stats.final_review.method.slice(1)}. ${formatNumber(stats.final_review.fixed_or_known)} flagged as already fixed or publicly known.`,
          },
        ]
      : []),
  ];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-28 border-b border-[var(--line)] bg-[var(--paper)] py-20"
    >
      <div className="valyu-container">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <div className="valyu-eyebrow mb-3">How It Works</div>
            <h2 className="valyu-serif text-[36px] text-[var(--ink)] sm:text-[44px]">
              How we checked 1.3 million rules.
            </h2>
          </div>
          <p className="max-w-[440px] text-[15px] leading-[1.58] text-[var(--body)]">
            Inspired by automated statutory audits of US federal law (Lexifina) and German
            regulations. This is the first systematic machine-assisted audit of UK legislation and
            live Parliamentary Bills.
          </p>
        </div>

        {/* Monoline schematic funnel bar */}
        <div className="mb-8 hidden border border-[var(--line)] bg-[var(--surface-2)] px-6 py-5 lg:block">
          <svg
            viewBox="0 0 1120 74"
            className="h-auto w-full"
            fill="none"
            role="img"
            aria-label="Six-stage audit funnel schematic"
          >
            <line x1="28" y1="26" x2="1092" y2="26" stroke="var(--line-plum)" strokeWidth="1.2" />
            <line
              x1="28"
              y1="26"
              x2="1092"
              y2="26"
              stroke="var(--plum)"
              strokeWidth="1.2"
              className="v-flow"
            />
            {stages.map((stage, i) => {
              const x = 28 + (i * (1092 - 28)) / Math.max(1, stages.length - 1);
              const isLast = i === stages.length - 1;
              return (
                <g key={stage.step}>
                  <rect
                    x={x - 9}
                    y={17}
                    width={18}
                    height={18}
                    fill={isLast ? "#C7E04A" : i >= 4 ? "#5E3454" : "var(--paper)"}
                    stroke="var(--ink)"
                    strokeWidth="1.2"
                  />
                  <text
                    x={x}
                    y={60}
                    textAnchor={i === 0 ? "start" : isLast ? "end" : "middle"}
                    fill="var(--ink)"
                    fontFamily="var(--font-mono), monospace"
                    fontSize="11"
                  >
                    {stage.step} · {stage.metric}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Funnel cards grid */}
        <div className="grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((stage, idx) => (
            <div key={stage.step} className="flex flex-col justify-between bg-[var(--paper)] p-6">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="valyu-mono text-[11px] font-medium tracking-[0.08em] text-[var(--plum-muted)]">
                    STAGE {stage.step}
                  </span>
                  <span
                    aria-hidden="true"
                    className={
                      idx === stages.length - 1
                        ? "h-3 w-3 border border-[#17141A] bg-[#C7E04A]"
                        : idx >= 4
                          ? "h-3 w-3 bg-[var(--plum)]"
                          : "h-3 w-3 border border-[var(--ink)] bg-[var(--paper)]"
                    }
                  />
                </div>
                <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  {stage.title}
                </h3>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="valyu-mono text-[26px] font-medium tracking-[-0.03em] text-[var(--plum)]">
                    {stage.metric}
                  </span>
                  <span className="valyu-mono text-[11px] uppercase tracking-[0.05em] text-[var(--muted)]">
                    {stage.unit}
                  </span>
                </div>
                <p className="mt-3 text-[14.5px] leading-[1.58] text-[var(--body)]">
                  {stage.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Funnel compression strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-[var(--line)] bg-[var(--surface-1)] px-5 py-3.5 text-[13px] text-[var(--body)]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
              Detector funnel
            </span>
            <span className="valyu-mono text-[12px] text-[var(--ink)]">
              {formatCompactNumber(stats.detectors.raw_flags)} raw flags →{" "}
              {formatCompactNumber(stats.detectors.dangling_reference_flags)} dangling refs →{" "}
              {formatNumber(stats.detectors.exception_shaped)} exception-shaped →{" "}
              {formatNumber(stats.detectors.exception_checked)} checked →{" "}
              {formatNumber(stats.detectors.exception_confirmed)} confirmed
            </span>
          </div>
          <span className="valyu-mono text-[11px] text-[var(--muted)]">
            Zero unverified claims published
          </span>
        </div>
      </div>
    </section>
  );
}
