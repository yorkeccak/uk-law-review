import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FindingsExplorer } from "@/components/FindingsExplorer";
import { PageHeader } from "@/components/PageHeader";
import { loadAuditData } from "@/lib/data";
import { formatNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "Explore all findings",
  description:
    "Search, filter, and download all verified drafting errors across UK legislation in force and live Parliamentary Bills.",
};

export default function ExplorePage() {
  const data = loadAuditData();

  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Explore all" }]} />

      <PageHeader
        eyebrow="Complete Dataset"
        title="Explore all findings."
        intro={`Search, filter, and export all ${formatNumber(data.summary.totalFindings)} verified findings by track, problem type, Parliamentary Bill, or verdict.`}
      />

      <Suspense
        fallback={
          <div className="valyu-container py-12 text-[15px] text-[var(--muted)]">
            Loading findings explorer...
          </div>
        }
      >
        <FindingsExplorer findings={data.findings} />
      </Suspense>
    </div>
  );
}
