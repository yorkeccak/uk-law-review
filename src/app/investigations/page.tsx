import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { SeverityBadge } from "@/components/ReviewBadge";
import { getInvestigationSections, loadAuditData } from "@/lib/data";
import { formatNumber, formatScore, getShortHeadline } from "@/lib/format";

export const metadata: Metadata = {
  title: "Investigations",
  description:
    "Targeted investigations into English vs Welsh texts, guidance that contradicts the law, missed deadlines and official briefings, never-commenced law, and statute-book trends.",
};

export default function InvestigationsPage() {
  const data = loadAuditData();
  const sections = getInvestigationSections(data);
  const promisedNever = data.stats.never_commenced.promised_but_never ?? [];
  const topAmended = data.stats.analytics?.most_amended_instruments?.slice(0, 3) ?? [];

  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Investigations" }]} />

      <PageHeader
        eyebrow="Beyond Automated Scans"
        title="Targeted investigations."
        intro="Five investigations into places where UK law breaks down beyond ordinary cross-reference slips, from English and Welsh texts that disagree to guidance that contradicts the Act."
      />

      <section className="bg-[var(--surface-3)] py-10 sm:py-12">
        <div className="valyu-container space-y-8">
          {sections.map((section) => (
            <article
              key={section.slug}
              className="border border-[var(--line)] bg-[var(--paper)]"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--line-soft)] bg-[var(--surface-1)] px-6 py-5 lg:flex-row lg:items-end">
                <div className="max-w-[780px]">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <span className="valyu-eyebrow">{section.eyebrow}</span>
                    <span className="valyu-mono border border-[var(--plum-100)] bg-[var(--plum-50)] px-2 py-0.5 text-[11px] font-medium text-[var(--plum)]">
                      {section.statLabel}
                    </span>
                  </div>
                  <h2 className="valyu-serif text-[26px] text-[var(--ink)] sm:text-[32px]">
                    <Link
                      href={`/investigations/${section.slug}`}
                      className="text-[var(--ink)] hover:text-[var(--plum)] hover:underline"
                    >
                      {section.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--body)]">
                    {section.summary}
                  </p>
                </div>

                <Link
                  href={`/investigations/${section.slug}`}
                  className="v-btn-secondary shrink-0 px-4 py-2.5 text-[13.5px]"
                >
                  Open full investigation →
                </Link>
              </div>

              {/* Finding-based investigations */}
              {section.findings.length > 0 && (
                <div className="divide-y divide-[var(--line-soft)]">
                  {section.findings.map((finding) => (
                    <div
                      key={finding.id}
                      className="flex flex-col justify-between gap-2 px-6 py-4 transition-colors hover:bg-[var(--surface-1)] sm:flex-row sm:items-center sm:gap-6"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-2">
                          <SeverityBadge finding={finding} />
                          <span className="valyu-mono text-[11px] text-[var(--muted)]">
                            {formatScore(finding.score)}/10 · {finding.provision}
                          </span>
                        </div>
                        <h3 className="text-[15.5px] font-semibold leading-[1.38] text-[var(--ink)]">
                          <Link
                            href={`/findings/${finding.id}`}
                            className="text-[var(--ink)] hover:text-[var(--plum)] hover:underline"
                          >
                            {getShortHeadline(finding)}
                          </Link>
                        </h3>
                      </div>

                      <Link
                        href={`/findings/${finding.id}`}
                        className="valyu-mono shrink-0 text-[11.5px] font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
                      >
                        Read finding →
                      </Link>
                    </div>
                  ))}
                </div>
              )}

              {/* Preview for Never-commenced law */}
              {section.slug === "never-commenced" && (
                <div className="p-6">
                  <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="border border-[var(--line-soft)] bg-[var(--surface-1)] p-4">
                      <div className="valyu-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                        Prospective provisions across UK Acts
                      </div>
                      <div className="valyu-serif mt-1 text-[30px] text-[var(--ink)]">
                        {formatNumber(data.stats.never_commenced.provisions_prospective_total)}
                      </div>
                      <div className="text-[13px] text-[var(--body)]">
                        across {formatNumber(data.stats.never_commenced.acts_with_prospective)} Acts
                      </div>
                    </div>
                    <div className="border border-[var(--line-soft)] bg-[var(--surface-1)] p-4">
                      <div className="valyu-mono text-[11px] uppercase tracking-[0.06em] text-[var(--plum-muted)]">
                        In Acts 10+ years old
                      </div>
                      <div className="valyu-serif mt-1 text-[30px] text-[var(--plum)]">
                        {formatNumber(data.stats.never_commenced.provisions_in_acts_10y_plus)}
                      </div>
                      <div className="text-[13px] text-[var(--body)]">
                        across {formatNumber(data.stats.never_commenced.acts_10y_plus)} Acts
                      </div>
                    </div>
                  </div>

                  {promisedNever.length > 0 && (
                    <div className="space-y-2">
                      <div className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                        Promised, never commenced ({promisedNever.length} examples)
                      </div>
                      <ul className="divide-y divide-[var(--line-soft)] border border-[var(--line-soft)]">
                        {promisedNever.map((item) => (
                          <li
                            key={item.provision}
                            className="flex flex-col justify-between gap-2 px-4 py-3 sm:flex-row sm:items-center"
                          >
                            <div>
                              <div className="text-[14.5px] font-semibold text-[var(--ink)]">
                                {item.provision}
                              </div>
                              <p className="text-[13.5px] text-[var(--body)]">{item.note}</p>
                            </div>
                            {item.url && (
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="valyu-mono shrink-0 text-[11.5px] text-[var(--plum)] underline"
                              >
                                legislation.gov.uk ↗
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Preview for Statute book in numbers */}
              {section.slug === "statute-book-numbers" && (
                <div className="p-6">
                  {data.stats.analytics?.ministers_vs_parliament?.headline && (
                    <p className="mb-4 border-l-[3px] border-l-[var(--plum)] bg-[var(--plum-50)] px-4 py-3 text-[14.5px] font-medium text-[var(--ink)]">
                      {data.stats.analytics.ministers_vs_parliament.headline}
                    </p>
                  )}
                  {topAmended.length > 0 && (
                    <div>
                      <div className="valyu-mono mb-2 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                        Most-rewritten laws on the statute book
                      </div>
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                        {topAmended.map((item) => (
                          <div
                            key={item.id}
                            className="border border-[var(--line-soft)] bg-[var(--surface-1)] p-4"
                          >
                            <div className="valyu-mono text-[13px] font-semibold text-[var(--plum)]">
                              {formatNumber(item.textual_amendments)} edits
                            </div>
                            <div className="mt-1 text-[14.5px] font-medium text-[var(--ink)]">
                              {item.title}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
