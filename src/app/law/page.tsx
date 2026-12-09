import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LawKindList } from "@/components/LawKindList";
import { PageHeader } from "@/components/PageHeader";
import { loadAuditData } from "@/lib/data";
import { formatNumber, getOneLineWhyItMatters, getShortHeadline } from "@/lib/format";

export const metadata: Metadata = {
  title: "Law in force",
  description:
    "Verified drafting errors across UK Acts and regulations currently in force, grouped by the type of problem.",
};

export default function LawInForcePage() {
  const data = loadAuditData();
  const { lawKindGroups, summary } = data;

  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Law in force" }]} />

      <PageHeader
        eyebrow="Active Statute Book"
        title="Law in force today."
        intro={`All ${formatNumber(summary.lawInForceTotal)} verified errors across ${formatNumber(summary.distinctLawInstruments)} UK Acts and regulations currently on the statute book, grouped by the type of problem.`}
        aside={
          <Link
            href="/explore?track=law-in-force"
            className="v-btn-secondary px-4 py-2.5 text-[13.5px]"
          >
            Search law in force →
          </Link>
        }
      />

      {/* Problem-type index strip */}
      <section className="border-b border-[var(--line)] bg-[var(--surface-1)] py-6">
        <div className="valyu-container">
          <div className="valyu-mono mb-3 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
            Jump to a problem type ({lawKindGroups.length} categories)
          </div>
          <div className="flex flex-wrap gap-2">
            {lawKindGroups.map((group) => (
              <a
                key={group.kind}
                href={`#kind-${group.kind}`}
                className="valyu-mono inline-flex items-center gap-2 border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-[12px] text-[var(--slate)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
              >
                <span>{group.label}</span>
                <span className="bg-[var(--plum-50)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--plum)]">
                  {group.findings.length}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Grouped findings */}
      <section className="bg-[var(--surface-3)] py-10 sm:py-12">
        <div className="valyu-container space-y-12">
          {lawKindGroups.map((group) => (
            <div key={group.kind} id={`kind-${group.kind}`} className="scroll-mt-24">
              <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div className="max-w-[740px]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="valyu-serif text-[26px] text-[var(--ink)] sm:text-[30px]">
                      {group.label}
                    </h2>
                    <span className="valyu-mono border border-[var(--plum-100)] bg-[var(--plum-50)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--plum)]">
                      {formatNumber(group.findings.length)}{" "}
                      {group.findings.length === 1 ? "finding" : "findings"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[var(--body)]">
                    {group.description}
                  </p>
                </div>

                <div className="valyu-mono text-[11.5px] text-[var(--muted)]">
                  {group.confirmedCount} confirmed
                  {group.plausibleCount > 0 ? ` · ${group.plausibleCount} plausible` : ""}
                </div>
              </div>

              <LawKindList
                kind={group.kind}
                items={group.findings.map((f) => ({
                  id: f.id,
                  provision: f.provision,
                  instrument: f.instrument,
                  track: f.track,
                  verdict: f.verdict,
                  score: f.score,
                  final_review: f.final_review,
                  impact: f.impact,
                  shortHeadline: getShortHeadline(f),
                  whyItMatters: getOneLineWhyItMatters(f),
                }))}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
