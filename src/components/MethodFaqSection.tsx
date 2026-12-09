import { formatDateLong, formatNumber } from "@/lib/format";
import type { AuditStats } from "@/lib/types";

export function MethodFaqSection({ stats }: { stats: AuditStats }) {
  const verifiedDate = formatDateLong(stats.generated);

  const faqs = [
    {
      q: "Is this legal advice?",
      a: "No. This site presents a technical research audit of statutory text. It is not legal advice and must not be relied upon to decide rights, obligations, tax liabilities, or litigation strategy. Always consult qualified counsel and the official statute book.",
    },
    {
      q: "When were these findings verified, and against which sources?",
      a: `All findings were verified against live legislation.gov.uk and current UK Parliament Bill prints on ${verifiedDate}. The initial bulk scan drew on ${stats.corpus.source}.`,
    },
    {
      q: "Could legislation.gov.uk be out of date because of unapplied changes?",
      a: "Yes, legislation.gov.uk carries an editorial backlog of unapplied amendments on some Acts. During verification, each finding was checked for outstanding or prospective effects listed on legislation.gov.uk, as well as the enacted text of the amending Act, to separate genuine drafting errors from editorial transcription slips.",
    },
    {
      q: "Does a confirmed error mean the law is void or unenforceable?",
      a: "Usually no. Under UK statutory interpretation doctrine (including Inco Europe Ltd v First Choice Distribution [2000] 1 WLR 586), courts may read words in or substitute an obviously intended cross-reference where the drafting slip and intended wording are plain. A confirmed error means the enacted words on the page do not work literally, creating ambiguity, compliance friction, or an arguable point until corrected.",
    },
    {
      q: "What do the badges 'Independently reviewed', 'Confirmed', 'Plausible', and 'Already fixed / known' mean?",
      a: stats.final_review
        ? `Confirmed means the literal textual defect was verified directly against the live official source. Plausible means a genuine ambiguity or likely defect exists, though an alternative reading may be arguable. Independently reviewed means the entry passed a second-stage adversarial check (${stats.final_review.method}: ${formatNumber(stats.final_review.survived)} of ${formatNumber(stats.final_review.reviewed)} survived). Already fixed / known marks items where an agreed amendment, correction slip, or prior notice was found during final review; those are kept in the full explorer for transparency and excluded from featured findings.`
        : "Confirmed means the literal textual defect was verified directly against the live official source. Plausible means a genuine ambiguity or likely defect exists, though an alternative reading may be arguable.",
    },
    {
      q: "How should corrections or updates be reported?",
      a: "Corrections, counter-readings, and updates on tabled amendments or correction slips are welcome. Because live Bills move quickly through Committee, Report, and Third Reading, status notes reflect the parliamentary record as of the verification date shown above.",
    },
  ];

  return (
    <section id="method" className="scroll-mt-28 border-b border-[var(--line)] bg-[var(--paper)] py-20">
      <div className="valyu-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <div className="valyu-eyebrow mb-3">Method &amp; Caveats</div>
            <h2 className="valyu-serif text-[36px] text-[var(--ink)] sm:text-[42px]">
              Questions, limits, and caveats.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.6] text-[var(--body)]">
              Every number on this site is computed directly from the audit dataset verified on{" "}
              <strong className="text-[var(--ink)]">{verifiedDate}</strong>. No findings are
              interpolated or estimated.
            </p>

            {/* About / Valyu attribution card */}
            <div className="mt-8 border border-[var(--line)] bg-[var(--surface-1)] p-6">
              <div className="valyu-mono mb-2 text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                About this research
              </div>
              <p className="text-[14.5px] leading-[1.6] text-[var(--body)]">
                Produced by autonomous AI reading, checking, and adversarial review agents, with
                Valyu for research, prior-art and novelty checks. Every finding was then checked
                against the official text on legislation.gov.uk and bills.parliament.uk.
              </p>
              <p className="mt-3 text-[14.5px] font-semibold leading-[1.6] text-[var(--ink)]">
                Disclaimer: this site is entirely managed and maintained by AI.
              </p>
              <a
                href="https://www.valyu.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="valyu-mono mt-4 inline-flex items-center gap-2 text-[12px] font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
              >
                Researched with Valyu (valyu.ai) ↗
              </a>
            </div>
          </div>

          <div className="divide-y divide-[var(--line-plum)] border-b border-t border-[var(--line-plum)]">
            {faqs.map((item, idx) => (
              <details key={item.q} open={idx < 2} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="valyu-mono shrink-0 text-[14px] text-[var(--plum)] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 pr-6 text-[15px] leading-[1.62] text-[var(--body)]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
