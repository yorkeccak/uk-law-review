import Link from "next/link";
import {
  formatInstrumentCode,
  formatScore,
  getOneLineWhyItMatters,
  getShortHeadline,
  slugifyBill,
} from "@/lib/format";
import type { Finding } from "@/lib/types";
import {
  FinalReviewBadge,
  KindBadge,
  SeverityBadge,
  TrackTag,
  VerdictBadge,
} from "./ReviewBadge";

interface FindingCardProps {
  finding: Finding;
  rank?: number;
  showTrack?: boolean;
  compact?: boolean;
}

export function FindingCard({
  finding,
  rank,
  showTrack = true,
  compact = false,
}: FindingCardProps) {
  const headline = getShortHeadline(finding);
  const whyItMatters = getOneLineWhyItMatters(finding);
  const billSlug = finding.bill ? slugifyBill(finding.bill) : null;

  return (
    <article className="flex flex-col justify-between border border-[var(--line)] bg-[var(--paper)] transition-colors hover:border-[var(--plum)]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-soft)] bg-[var(--surface-1)] px-5 py-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {rank !== undefined && (
              <span className="valyu-mono mr-1 text-[11px] font-medium text-[var(--plum-muted)]">
                #{String(rank).padStart(2, "0")}
              </span>
            )}
            <SeverityBadge finding={finding} />
            <KindBadge kind={finding.kind} track={finding.track} />
            {showTrack && <TrackTag finding={finding} />}
            <FinalReviewBadge status={finding.final_review} />
          </div>
          <span className="valyu-mono text-[11px] text-[var(--muted)]">
            {formatScore(finding.score)}/10
          </span>
        </div>

        <div className={compact ? "p-5" : "p-6"}>
          <div className="valyu-mono mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-[var(--muted)]">
            {finding.track === "live-bill" && finding.bill && billSlug ? (
              <Link
                href={`/bills/${billSlug}`}
                className="text-[var(--plum-muted)] underline decoration-[var(--plum-200)] underline-offset-4 hover:text-[var(--plum)]"
              >
                {finding.bill}
              </Link>
            ) : (
              <span>{formatInstrumentCode(finding.instrument)}</span>
            )}
            <span aria-hidden="true">·</span>
            <span className="truncate">{finding.provision}</span>
          </div>

          <h2 className="text-[19px] font-semibold leading-[1.35] tracking-[-0.015em] text-[var(--ink)]">
            <Link
              href={`/findings/${finding.id}`}
              className="text-[var(--ink)] transition-colors hover:text-[var(--plum)]"
            >
              {headline}
            </Link>
          </h2>

          <p className="mt-3 text-[14.5px] leading-[1.58] text-[var(--body)]">
            <span className="valyu-mono mr-2 text-[10.5px] uppercase tracking-[0.06em] text-[var(--plum-muted)]">
              Why it matters:
            </span>
            {whyItMatters}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-soft)] bg-[var(--surface-1)]/50 px-5 py-3">
        <VerdictBadge verdict={finding.verdict} />
        {finding.sources && finding.sources[0] && (
          <a
            href={finding.sources[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="valyu-mono text-[12px] font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
          >
            Official source ↗
          </a>
        )}
        <Link
          href={`/findings/${finding.id}`}
          className="valyu-mono text-[12px] font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
        >
          Read full finding →
        </Link>
      </div>
    </article>
  );
}
