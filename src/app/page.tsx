import Link from "next/link";
import { FindingCard } from "@/components/FindingCard";
import { getInvestigationSections, loadAuditData } from "@/lib/data";
import { formatCompactNumber, formatDateLong, formatNumber } from "@/lib/format";

export default function HomePage() {
  const data = loadAuditData();
  const { stats, summary, topStories } = data;
  const verifiedDate = formatDateLong(stats.generated);
  const featuredStories = topStories.slice(0, 4);
  const investigations = getInvestigationSections(data);

  const sectionCards = [
    {
      href: "/stories",
      eyebrow: "Highlights",
      title: "Top stories",
      metric: `${featuredStories.length > 0 ? topStories.length : 0} top findings`,
      description:
        "The highest-consequence unresolved errors in UK Acts and live Bills, written in plain English first.",
    },
    {
      href: "/bills",
      eyebrow: "Parliament",
      title: "Bills in Parliament",
      metric: `${formatNumber(summary.distinctBills)} Bills · ${formatNumber(summary.liveBillStrong)} strong`,
      description:
        "Errors in draft laws Parliament is debating right now, still fixable with a quick amendment before Royal Assent.",
    },
    {
      href: "/law",
      eyebrow: "Statute Book",
      title: "Law in force",
      metric: `${formatNumber(summary.lawInForceTotal)} errors · ${data.lawKindGroups.length} types`,
      description:
        "Defects in Acts and regulations that apply today, grouped by problem type such as wrong cross-references or deleted rules.",
    },
    {
      href: "/investigations",
      eyebrow: "Deep Dives",
      title: "Investigations",
      metric: `${investigations.length} investigations`,
      description:
        "English vs Welsh divergences, guidance that contradicts the law, deadlines and official briefings, never-commenced law, and statute-book data.",
    },
    {
      href: "/explore",
      eyebrow: "Full Database",
      title: "Explore all",
      metric: `${formatNumber(summary.totalFindings)} verified entries`,
      description:
        "Search and filter every finding by track, problem type, Bill, or verdict, and download the dataset as CSV or JSON.",
    },
    {
      href: "/method",
      eyebrow: "Verification",
      title: "How we did it",
      metric: "6-stage audit",
      description:
        "How AI agents read and refuted candidates against live official text, a 60-second UK law primer, null results, and caveats.",
    },
  ];

  return (
    <div>
      {/* Compact opening band */}
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-12 sm:py-16">
        <div className="valyu-container">
          <div className="max-w-[780px]">
            <div className="valyu-eyebrow mb-4 flex flex-wrap items-center gap-2.5">
              <span>UK Statute Audit</span>
              <span aria-hidden="true" className="text-[var(--faint)]">
                /
              </span>
              <span>Verified {verifiedDate}</span>
              <span aria-hidden="true" className="text-[var(--faint)]">
                /
              </span>
              <a
                href="https://www.valyu.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
              >
                Researched with Valyu
              </a>
            </div>

            <h1 className="valyu-serif text-[36px] leading-[1.06] tracking-[-0.02em] text-[var(--ink)] sm:text-[50px]">
              Verified drafting errors in UK law and live Parliamentary Bills.
            </h1>

            <p className="mt-4 text-[17px] leading-[1.58] text-[var(--body)]">
              AI agents read {formatNumber(stats.swarm.statutes_read)} UK Acts and regulations,
              checked the amendments in {formatNumber(stats.bills.bills_linted)} Bills before
              Parliament, and investigated bilingual texts, official guidance and missed deadlines.
              A second set of agents then tried to disprove every finding against
              legislation.gov.uk and checked it had not already been reported.
            </p>

            <p className="valyu-mono mt-4 inline-block border border-[var(--line)] bg-[var(--surface-1)] px-3 py-1.5 text-[12px] uppercase tracking-[0.06em] text-[var(--plum-muted)]">
              Disclaimer: entirely managed and maintained by AI. Not legal advice.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/stories" className="v-btn-primary">
                Read top stories <span aria-hidden="true">→</span>
              </Link>
              <Link href="/explore" className="v-btn-secondary">
                Explore all {formatNumber(summary.totalFindings)} findings
              </Link>
            </div>
          </div>

          {/* Three headline numbers */}
          <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
            <div className="bg-[var(--surface-1)] p-6">
              <div className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                Law in force today
              </div>
              <div className="valyu-serif mt-2 text-[42px] leading-none text-[var(--ink)]">
                {formatNumber(summary.lawInForceConfirmed)}
              </div>
              <p className="mt-2 text-[14px] text-[var(--body)]">
                Confirmed errors across {formatNumber(summary.distinctLawInstruments)} Acts and
                regulations ({formatNumber(summary.lawInForceTotal)} including plausible).
              </p>
            </div>

            <div className="bg-[var(--surface-1)] p-6">
              <div className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                Bills before Parliament
              </div>
              <div className="valyu-serif mt-2 text-[42px] leading-none text-[var(--plum)]">
                {formatNumber(summary.liveBillTotal)}
              </div>
              <p className="mt-2 text-[14px] text-[var(--body)]">
                Verified defects in {formatNumber(summary.distinctBills)} live Bills (
                {formatNumber(summary.liveBillStrong)} strong), still fixable before passage.
              </p>
            </div>

            <div className="bg-[var(--surface-1)] p-6">
              <div className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Corpus scanned
              </div>
              <div className="valyu-serif mt-2 text-[42px] leading-none text-[var(--ink)]">
                {formatCompactNumber(stats.corpus.provisions_scanned)}
              </div>
              <p className="mt-2 text-[14px] text-[var(--body)]">
                Statutory provisions scanned across {formatNumber(stats.corpus.instruments)}{" "}
                official UK instruments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Top stories (4 highest-score cards) */}
      <section className="border-b border-[var(--line)] bg-[var(--surface-3)] py-12 sm:py-14">
        <div className="valyu-container">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="valyu-eyebrow mb-2">Highest Consequence</div>
              <h2 className="valyu-serif text-[28px] text-[var(--ink)] sm:text-[34px]">
                Top stories from the audit.
              </h2>
            </div>
            <Link
              href="/stories"
              className="valyu-mono text-[12px] font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
            >
              See all {topStories.length} top stories →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {featuredStories.map((finding, idx) => (
              <FindingCard key={finding.id} finding={finding} rank={idx + 1} compact />
            ))}
          </div>
        </div>
      </section>

      {/* Section directory */}
      <section className="bg-[var(--paper)] py-12 sm:py-14">
        <div className="valyu-container">
          <div className="mb-7">
            <div className="valyu-eyebrow mb-2">Navigate the Audit</div>
            <h2 className="valyu-serif text-[28px] text-[var(--ink)] sm:text-[34px]">
              Browse by section.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-2 lg:grid-cols-3">
            {sectionCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between bg-[var(--paper)] p-6 transition-colors hover:bg-[var(--surface-1)]"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="valyu-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                      {card.eyebrow}
                    </span>
                    <span className="valyu-mono text-[11px] text-[var(--muted)]">
                      {card.metric}
                    </span>
                  </div>
                  <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[var(--ink)] group-hover:text-[var(--plum)]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[var(--body)]">
                    {card.description}
                  </p>
                </div>

                <div className="valyu-mono mt-5 text-[12px] font-medium text-[var(--plum)]">
                  Open section →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
