import { formatCompactNumber, formatDateLong, formatNumber } from "@/lib/format";
import type { DerivedAuditData } from "@/lib/types";

export function Hero({ data }: { data: DerivedAuditData }) {
  const { stats, summary } = data;
  const verifiedDate = formatDateLong(stats.generated);

  return (
    <section id="top" className="border-b border-[var(--line)] bg-[var(--paper)]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 lg:grid-cols-[1.18fr_0.82fr]">
        <div className="px-5 py-12 sm:px-10 lg:py-16 lg:pr-14">
          <div className="valyu-eyebrow mb-5 flex flex-wrap items-center gap-3">
            <span>UK Statute Audit</span>
            <span aria-hidden="true" className="text-[var(--faint)]">
              /
            </span>
            <span>Verified {verifiedDate}</span>
          </div>

          <h1 className="valyu-serif mb-7 max-w-[650px] text-[38px] leading-[1.06] tracking-[-0.02em] text-[var(--ink)] sm:text-[52px]">
            An AI audit of UK law found {formatNumber(summary.lawInForceConfirmed)} confirmed
            errors in laws in force today.
          </h1>

          {/* 3-line plain-English explainer above the fold */}
          <dl className="mb-8 divide-y divide-[var(--line-soft)] border border-[var(--line)] bg-[var(--surface-1)]">
            <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-[132px_1fr] sm:gap-4">
              <dt className="valyu-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--plum)] sm:pt-1">
                What we did
              </dt>
              <dd className="text-[15.5px] leading-[1.52] text-[var(--ink)]">
                Hundreds of AI agents read about 100 Acts and regulations clause by clause and checked
                every amendment in {formatNumber(stats.bills.bills_linted)} Bills before Parliament.
                Others compared English and Welsh texts, compared government guidance with the law it
                describes, and checked legal deadlines. A second set of agents then tried to disprove
                every finding against the official text, and checked it had not already been reported.
              </dd>
            </div>

            <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-[132px_1fr] sm:gap-4">
              <dt className="valyu-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--plum)] sm:pt-1">
                What we found
              </dt>
              <dd className="text-[15.5px] leading-[1.52] text-[var(--ink)]">
                <strong>{formatNumber(summary.lawInForceConfirmed)} confirmed errors</strong> in
                laws that apply today across {formatNumber(summary.distinctLawInstruments)} Acts and
                regulations, plus <strong>{formatNumber(summary.liveBillTotal)} errors</strong> in{" "}
                {formatNumber(stats.bills.bills_linted)} Bills Parliament is debating right now.
              </dd>
            </div>

            <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-[132px_1fr] sm:gap-4">
              <dt className="valyu-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--plum)] sm:pt-1">
                Why it matters
              </dt>
              <dd className="text-[15.5px] leading-[1.52] text-[var(--ink)]">
                Laws that point to the wrong place can be argued over in court, mis-applied by
                officials, or simply fail to work as written. Catching them before a Bill passes
                takes a one-line fix.
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#lead-finding" className="v-btn-primary">
              Read the lead story <span aria-hidden="true">→</span>
            </a>
            <a href="#law-in-60s" className="v-btn-secondary">
              New to UK law? Start here
            </a>
            <a
              href="#explorer"
              className="valyu-mono px-2 py-3 text-[12px] uppercase tracking-[0.06em] text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
            >
              Browse all {formatNumber(summary.totalFindings)} →
            </a>
          </div>
        </div>

        {/* Valyu measured-grid + monoline schematic panel */}
        <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden border-t border-[var(--line-soft)] bg-[var(--surface-1)] p-6 sm:p-9 lg:min-h-[500px] lg:border-l lg:border-t-0">
          <div className="v-grid--ink" aria-hidden="true">
            <div
              className="v-cell"
              style={{
                left: "11.11%",
                top: "16.66%",
                width: "11.111%",
                height: "16.666%",
                animationDelay: "0s",
              }}
            />
            <div
              className="v-cell"
              style={{
                left: "33.33%",
                top: "33.33%",
                width: "11.111%",
                height: "16.666%",
                animationDelay: "0.6s",
              }}
            />
            <div
              className="v-cell--pop"
              style={{
                left: "55.55%",
                top: "50%",
                width: "11.111%",
                height: "16.666%",
                animationDelay: "1.1s",
              }}
            />
            <div
              className="v-cell"
              style={{
                left: "77.77%",
                top: "16.66%",
                width: "11.111%",
                height: "16.666%",
                animationDelay: "1.8s",
              }}
            />
            <div
              className="v-cell--pop"
              style={{
                left: "22.22%",
                top: "66.66%",
                width: "11.111%",
                height: "16.666%",
                animationDelay: "2.4s",
              }}
            />
            <div className="v-scanline" />
          </div>

          <div className="relative z-10 flex items-center justify-between border-b border-[var(--line)] pb-3">
            <span className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
              AUDIT SCOPE
            </span>
            <span className="valyu-mono text-[11px] text-[var(--muted)]">
              {formatCompactNumber(stats.corpus.provisions_scanned)} rules scanned
            </span>
          </div>

          <div className="relative z-10 my-5 flex flex-1 items-center justify-center">
            <svg
              viewBox="0 0 460 280"
              className="h-auto w-full max-w-[430px]"
              fill="none"
              role="img"
              aria-label="Flow from UK laws and live Bills through automated checks and live verification to confirmed drafting errors"
            >
              <g stroke="var(--faint)" strokeWidth="1.2">
                <path className="v-flow" d="M114 55 C 185 55, 200 140, 266 140" />
                <path
                  className="v-flow"
                  style={{ animationDelay: "0.3s" }}
                  d="M114 112 C 185 112, 200 140, 266 140"
                />
                <path
                  className="v-flow"
                  style={{ animationDelay: "0.6s" }}
                  d="M114 168 C 185 168, 200 140, 266 140"
                />
                <path
                  className="v-flow"
                  style={{ animationDelay: "0.9s" }}
                  d="M114 225 C 185 225, 200 140, 266 140"
                />
              </g>

              <g stroke="var(--ink)" strokeWidth="1.3" fill="var(--paper)">
                <rect x="96" y="46" width="18" height="18" />
                <rect x="96" y="103" width="18" height="18" />
                <rect x="96" y="159" width="18" height="18" />
                <rect x="96" y="216" width="18" height="18" />
              </g>

              <g fill="var(--slate)" fontFamily="var(--font-mono), monospace" fontSize="10.5">
                <text x="12" y="59">UK ACTS</text>
                <text x="12" y="116">MINISTER SIs</text>
                <text x="12" y="172">DEVOLVED</text>
                <text x="12" y="229">LIVE BILLS</text>
              </g>

              <rect className="v-beat" x="266" y="120" width="40" height="40" fill="#5E3454" />
              <line x1="306" y1="140" x2="362" y2="140" stroke="var(--ink)" strokeWidth="1.3" />
              <rect
                className="v-spark"
                x="362"
                y="130"
                width="20"
                height="20"
                fill="#C7E04A"
                stroke="#17141A"
                strokeWidth="1.3"
              />

              <g fill="var(--ink)" fontFamily="var(--font-mono), monospace" fontSize="10.5">
                <text x="242" y="184">CHECK LIVE TEXT</text>
                <text x="352" y="118" fill="var(--plum-muted)">
                  {formatNumber(summary.totalFindings)}
                </text>
                <text x="346" y="168">VERIFIED</text>
              </g>
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-3 border-t border-[var(--line)] pt-4">
            <div>
              <div className="valyu-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">
                Scanned
              </div>
              <div className="valyu-mono mt-0.5 text-[15px] font-medium text-[var(--ink)]">
                {formatCompactNumber(stats.corpus.provisions_scanned)}
              </div>
            </div>
            <div>
              <div className="valyu-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">
                Active laws
              </div>
              <div className="valyu-mono mt-0.5 text-[15px] font-medium text-[var(--ink)]">
                {formatNumber(summary.lawInForceConfirmed)} errors
              </div>
            </div>
            <div>
              <div className="valyu-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">
                Live Bills
              </div>
              <div className="valyu-mono mt-0.5 text-[15px] font-medium text-[var(--plum)]">
                {formatNumber(summary.liveBillTotal)} errors
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
