export function NullResultsSection({ nulls }: { nulls: string[] }) {
  if (!nulls || nulls.length === 0) {
    return null;
  }

  return (
    <section
      id="null-results"
      className="scroll-mt-28 border-b border-[var(--line)] bg-[var(--surface-3)] py-16"
    >
      <div className="valyu-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="valyu-eyebrow mb-3">Negative Findings</div>
            <h2 className="valyu-serif text-[32px] text-[var(--ink)] sm:text-[38px]">
              What we checked and found clean.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.58] text-[var(--body)]">
              Reporting null checks alongside confirmed errors guards against selective reporting
              and shows where existing parliamentary safeguards held up.
            </p>
          </div>

          <div className="space-y-3">
            {nulls.map((entry) => (
              <div
                key={entry}
                className="flex items-start gap-4 border border-[var(--line)] bg-[var(--paper)] p-5"
              >
                <span className="valyu-mono mt-0.5 shrink-0 border border-[var(--line)] bg-[var(--surface-2)] px-2 py-0.5 text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                  Null
                </span>
                <p className="text-[15px] leading-[1.6] text-[var(--slate)]">{entry}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
