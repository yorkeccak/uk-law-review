import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LawPrimerSection } from "@/components/LawPrimerSection";
import { MethodFaqSection } from "@/components/MethodFaqSection";
import { NullResultsSection } from "@/components/NullResultsSection";
import { PageHeader } from "@/components/PageHeader";
import { PipelineSection } from "@/components/PipelineSection";
import { WhatHappensNextSection } from "@/components/WhatHappensNextSection";
import { loadAuditData } from "@/lib/data";
import { formatCompactNumber, formatDateLong } from "@/lib/format";

export const metadata: Metadata = {
  title: "How we did it",
  description:
    "How autonomous AI agents audit UK statutes and Parliamentary Bills, adversarially verify every finding against live official text, and publish what checked out clean.",
};

const METHOD_SECTIONS = [
  { href: "#how-it-works", label: "Audit pipeline" },
  { href: "#law-in-60s", label: "Law in 60 seconds" },
  { href: "#null-results", label: "What we found clean" },
  { href: "#method", label: "Caveats & FAQ" },
  { href: "#what-happens-next", label: "What happens next" },
];

export default function MethodPage() {
  const data = loadAuditData();
  const verifiedDate = formatDateLong(data.stats.generated);

  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "How we did it" }]} />

      <PageHeader
        eyebrow={`Methodology · Verified ${verifiedDate}`}
        title="How we did it."
        intro={`How our audit scanned ${formatCompactNumber(data.stats.corpus.provisions_scanned)} provisions, tried to disprove every candidate against legislation.gov.uk, and what it found clean.`}
        aside={
          <a
            href="https://www.valyu.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="valyu-mono inline-flex items-center gap-2 border border-[var(--line)] bg-[var(--surface-1)] px-4 py-2.5 text-[12px] font-medium text-[var(--plum)] hover:border-[var(--plum)]"
          >
            Researched with Valyu ↗
          </a>
        }
      />

      {/* Quick section jump bar */}
      <nav
        aria-label="On this page"
        className="border-b border-[var(--line)] bg-[var(--surface-1)] py-3.5"
      >
        <div className="valyu-container flex flex-wrap items-center gap-2">
          <span className="valyu-mono mr-2 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
            Jump to:
          </span>
          {METHOD_SECTIONS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="valyu-mono border border-[var(--line)] bg-[var(--paper)] px-3 py-1 text-[11.5px] text-[var(--slate)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <PipelineSection data={data} />
      <LawPrimerSection workedExample={data.workedExample} />
      <NullResultsSection nulls={data.stats.nulls} />
      <MethodFaqSection stats={data.stats} />
      <WhatHappensNextSection data={data} />
    </div>
  );
}
