import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BillFindingsList } from "@/components/BillFindingsList";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { loadAuditData } from "@/lib/data";
import { formatNumber } from "@/lib/format";

export function generateStaticParams() {
  const data = loadAuditData();
  return data.billGroups.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = loadAuditData();
  const group = data.billGroups.find((g) => g.slug === slug);
  if (!group) {
    return { title: "Bill not found" };
  }
  return {
    title: group.bill,
    description: `${group.findings.length} verified drafting errors (${group.strongCount} strong) found in the ${group.bill}.`,
  };
}

export default async function BillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = loadAuditData();
  const groupIndex = data.billGroups.findIndex((g) => g.slug === slug);

  if (groupIndex === -1) {
    notFound();
  }

  const group = data.billGroups[groupIndex];
  const prevBill = groupIndex > 0 ? data.billGroups[groupIndex - 1] : null;
  const nextBill =
    groupIndex < data.billGroups.length - 1 ? data.billGroups[groupIndex + 1] : null;

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Bills in Parliament", href: "/bills" },
          { label: group.bill },
        ]}
      />

      <PageHeader
        eyebrow={group.stage || "Live Parliamentary Bill"}
        title={group.bill}
        intro={`We verified ${formatNumber(group.findings.length)} drafting errors in this Bill (${formatNumber(group.strongCount)} strong, ${formatNumber(group.moderateCount)} moderate, ${formatNumber(group.slipCount)} minor slips), ordered strongest first.`}
        aside={
          <div className="flex flex-wrap items-center gap-2.5">
            {group.textUrl && (
              <a
                href={group.textUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v-btn-secondary px-4 py-2.5 text-[13.5px]"
              >
                Official Bill text ↗
              </a>
            )}
            <Link
              href={`/explore?bill=${encodeURIComponent(group.bill)}`}
              className="valyu-mono border border-[var(--line)] bg-[var(--surface-1)] px-3.5 py-2.5 text-[11.5px] uppercase tracking-[0.06em] text-[var(--plum)] hover:border-[var(--plum)]"
            >
              Export / filter →
            </Link>
          </div>
        }
      />

      <section className="border-b border-[var(--line)] bg-[var(--surface-3)] py-10 sm:py-12">
        <div className="valyu-container">
          <BillFindingsList
            findings={group.findings}
            strongCount={group.strongCount}
            moderateCount={group.moderateCount}
            slipCount={group.slipCount}
          />
        </div>
      </section>

      {/* Adjacent Bills navigation */}
      <section className="bg-[var(--paper)] py-8">
        <div className="valyu-container">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {prevBill ? (
              <Link
                href={`/bills/${prevBill.slug}`}
                className="border border-[var(--line)] bg-[var(--surface-1)] p-4 transition-colors hover:border-[var(--plum)]"
              >
                <div className="valyu-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  ← Previous Bill
                </div>
                <div className="mt-1 text-[15px] font-semibold text-[var(--ink)]">
                  {prevBill.bill}
                </div>
              </Link>
            ) : (
              <div />
            )}

            <Link
              href="/bills"
              className="flex items-center justify-center border border-[var(--line)] bg-[var(--paper)] p-4 text-center transition-colors hover:border-[var(--plum)]"
            >
              <span className="valyu-mono text-[12px] font-medium text-[var(--plum)]">
                All {data.billGroups.length} Bills in Parliament
              </span>
            </Link>

            {nextBill ? (
              <Link
                href={`/bills/${nextBill.slug}`}
                className="border border-[var(--line)] bg-[var(--surface-1)] p-4 text-left transition-colors hover:border-[var(--plum)] sm:text-right"
              >
                <div className="valyu-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  Next Bill →
                </div>
                <div className="mt-1 text-[15px] font-semibold text-[var(--ink)]">
                  {nextBill.bill}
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
