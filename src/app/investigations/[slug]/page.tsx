import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FindingCard } from "@/components/FindingCard";
import { NeverCommencedSection } from "@/components/NeverCommencedSection";
import { PageHeader } from "@/components/PageHeader";
import { StatuteBookSection } from "@/components/StatuteBookSection";
import {
  getInvestigationBySlug,
  getInvestigationSections,
  loadAuditData,
} from "@/lib/data";

export function generateStaticParams() {
  const data = loadAuditData();
  return getInvestigationSections(data).map((section) => ({
    slug: section.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const section = getInvestigationBySlug(slug);
  if (!section) {
    return { title: "Investigation not found" };
  }
  return {
    title: section.title,
    description: section.summary,
  };
}

export default async function InvestigationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = loadAuditData();
  const sections = getInvestigationSections(data);
  const idx = sections.findIndex((s) => s.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const section = sections[idx];
  const prev = idx > 0 ? sections[idx - 1] : null;
  const next = idx < sections.length - 1 ? sections[idx + 1] : null;

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Investigations", href: "/investigations" },
          { label: section.title },
        ]}
      />

      <PageHeader
        eyebrow={`${section.eyebrow} · ${section.statLabel}`}
        title={section.title}
        intro={section.summary}
        aside={
          <Link href="/investigations" className="v-btn-secondary px-4 py-2.5 text-[13.5px]">
            ← All investigations
          </Link>
        }
      />

      {section.slug === "never-commenced" ? (
        <NeverCommencedSection data={data.stats.never_commenced} />
      ) : section.slug === "statute-book-numbers" ? (
        <StatuteBookSection analytics={data.stats.analytics} />
      ) : (
        <section className="border-b border-[var(--line)] bg-[var(--surface-3)] py-10 sm:py-12">
          <div className="valyu-container">
            {section.findings.length === 0 ? (
              <div className="border border-[var(--line)] bg-[var(--paper)] p-8 text-[15px] text-[var(--body)]">
                No findings recorded in this category yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {section.findings.map((finding, i) => (
                  <FindingCard
                    key={finding.id}
                    finding={finding}
                    rank={i + 1}
                    showTrack={false}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Prev / Next investigation navigation */}
      <section className="bg-[var(--paper)] py-8">
        <div className="valyu-container">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {prev ? (
              <Link
                href={`/investigations/${prev.slug}`}
                className="border border-[var(--line)] bg-[var(--surface-1)] p-4 transition-colors hover:border-[var(--plum)]"
              >
                <div className="valyu-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  ← Previous investigation
                </div>
                <div className="mt-1 text-[15px] font-semibold text-[var(--ink)]">
                  {prev.title}
                </div>
              </Link>
            ) : (
              <div />
            )}

            <Link
              href="/investigations"
              className="flex items-center justify-center border border-[var(--line)] bg-[var(--paper)] p-4 text-center transition-colors hover:border-[var(--plum)]"
            >
              <span className="valyu-mono text-[12px] font-medium text-[var(--plum)]">
                All {sections.length} investigations
              </span>
            </Link>

            {next ? (
              <Link
                href={`/investigations/${next.slug}`}
                className="border border-[var(--line)] bg-[var(--surface-1)] p-4 text-left transition-colors hover:border-[var(--plum)] sm:text-right"
              >
                <div className="valyu-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  Next investigation →
                </div>
                <div className="mt-1 text-[15px] font-semibold text-[var(--ink)]">
                  {next.title}
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
