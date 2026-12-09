import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FindingCard } from "@/components/FindingCard";
import { GlossaryText } from "@/components/GlossaryText";
import { PageHeader } from "@/components/PageHeader";
import { loadAuditData } from "@/lib/data";
import { formatNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "Top stories",
  description:
    "The highest-consequence unresolved drafting errors found across UK Acts in force and Bills before Parliament.",
};

export default function StoriesPage() {
  const data = loadAuditData();
  const stories = data.topStories;

  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Top stories" }]} />

      <PageHeader
        eyebrow="Highest-Scoring Findings"
        title="Top stories from the audit."
        intro={`The ${stories.length} highest-consequence unresolved errors across UK statutes and live Parliamentary Bills, explained in plain English first.`}
        aside={
          <Link href="/explore" className="v-btn-secondary px-4 py-2.5 text-[13.5px]">
            Browse all {formatNumber(data.summary.totalFindings)} findings →
          </Link>
        }
      />

      <section className="bg-[var(--surface-3)] py-10 sm:py-12">
        <div className="valyu-container">
          <div className="mb-8 border border-[var(--line-plum)] border-l-[3px] border-l-[var(--plum)] bg-[var(--paper)] px-5 py-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
              <span className="valyu-mono shrink-0 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--plum)]">
                Keep in mind
              </span>
              <p className="text-[14.5px] leading-[1.58] text-[var(--slate)]">
                <GlossaryText text="UK judges can often rescue an obvious typo through purposive construction (under the Inco Europe rule). Most errors here mean the enacted words on the page do not work literally, not that the entire law is void." />
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {stories.map((finding, idx) => (
              <FindingCard key={finding.id} finding={finding} rank={idx + 1} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
