import { formatNumber } from "@/lib/format";
import type { AuditStats } from "@/lib/types";

export function NeverCommencedSection({
  data,
}: {
  data: AuditStats["never_commenced"];
}) {
  const sortedExamples = [...data.examples].sort((a, b) => b[1] - a[1]);
  const maxExample = sortedExamples.reduce((max, [, count]) => Math.max(max, count), 1);
  const promisedList = data.promised_but_never ?? [];

  return (
    <section
      id="never-commenced"
      className="border-b border-[var(--line)] bg-[var(--paper)] py-12 sm:py-16"
    >
      <div className="valyu-container space-y-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <div className="valyu-eyebrow mb-3">Scale of the Problem</div>
            <h2 className="valyu-serif text-[30px] text-[var(--ink)] sm:text-[36px]">
              Laws Parliament passed, then never switched on.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.6] text-[var(--body)]">
              UK statutes often leave commencement to ministerial orders that are never made.
              Across the statute book, thousands of enacted provisions remain marked Prospective
              more than a decade after Royal Assent.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)]">
              <div className="bg-[var(--surface-1)] p-5">
                <div className="valyu-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                  Prospective total
                </div>
                <div className="valyu-serif mt-2 text-[34px] leading-none text-[var(--ink)]">
                  {formatNumber(data.provisions_prospective_total)}
                </div>
                <div className="mt-2 text-[13px] text-[var(--body)]">
                  provisions across {formatNumber(data.acts_with_prospective)} Acts
                </div>
              </div>

              <div className="bg-[var(--surface-1)] p-5">
                <div className="valyu-mono text-[11px] uppercase tracking-[0.06em] text-[var(--plum-muted)]">
                  Acts 10+ years old
                </div>
                <div className="valyu-serif mt-2 text-[34px] leading-none text-[var(--plum)]">
                  {formatNumber(data.provisions_in_acts_10y_plus)}
                </div>
                <div className="mt-2 text-[13px] text-[var(--body)]">
                  provisions across {formatNumber(data.acts_10y_plus)} Acts
                </div>
              </div>
            </div>

            <div className="mt-6 border border-[var(--line)] bg-[var(--surface-2)] p-4">
              <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Counting caveat
              </div>
              <p className="text-[13.5px] leading-[1.58] text-[var(--body)]">{data.caveat}</p>
            </div>
          </div>

          <div className="border border-[var(--line)] bg-[var(--surface-1)] p-6 sm:p-8">
            <div className="valyu-mono mb-2 text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
              Selected Acts with uncommenced provisions
            </div>
            <h3 className="mb-6 text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Provisions marked Prospective on legislation.gov.uk
            </h3>

            <div className="space-y-5">
              {sortedExamples.map(([title, count], idx) => {
                const pct = Math.max(6, (count / maxExample) * 100);
                return (
                  <div key={title}>
                    <div className="mb-2 flex items-baseline justify-between gap-4">
                      <span className="text-[15px] font-medium text-[var(--ink)]">{title}</span>
                      <span className="valyu-mono shrink-0 text-[13.5px] font-medium text-[var(--plum)]">
                        {formatNumber(count)} provisions
                      </span>
                    </div>
                    <div className="h-3.5 w-full bg-[var(--line)]">
                      <div
                        className="h-full"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: idx === 0 ? "var(--plum)" : "var(--plum-300)",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Promised but never commenced */}
        {promisedList.length > 0 && (
          <div className="border-t border-[var(--line)] pt-10">
            <div className="mb-6 max-w-[720px]">
              <div className="valyu-eyebrow mb-2">Promised, Never Switched On</div>
              <h2 className="valyu-serif text-[28px] text-[var(--ink)] sm:text-[34px]">
                Notable duties ministers said they would commence.
              </h2>
              <p className="mt-2 text-[15px] leading-[1.58] text-[var(--body)]">
                Each provision below passed Parliament and received ministerial or manifesto backing
                for commencement, yet remains uncommenced on legislation.gov.uk.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {promisedList.map((item) => (
                <article
                  key={item.provision}
                  className="flex flex-col justify-between border border-[var(--line)] bg-[var(--surface-1)] p-6"
                >
                  <div>
                    <div className="valyu-mono mb-2 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
                      Prospective
                    </div>
                    <h3 className="text-[17px] font-semibold leading-[1.35] text-[var(--ink)]">
                      {item.provision}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.58] text-[var(--body)]">
                      {item.note}
                    </p>
                  </div>

                  {item.url && (
                    <div className="mt-5 border-t border-[var(--line-soft)] pt-3">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="valyu-mono text-[11.5px] font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
                      >
                        View on legislation.gov.uk ↗
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
