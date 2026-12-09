"use client";

import Link from "next/link";
import { useState } from "react";
import { formatInstrumentCode, formatScore } from "@/lib/format";
import type { Finding } from "@/lib/types";
import { FinalReviewBadge, SeverityBadge, VerdictBadge } from "./ReviewBadge";

const INITIAL_LIMIT = 8;

export interface LawKindListItem {
  id: string;
  provision: string;
  instrument: string;
  track: Finding["track"];
  verdict: string;
  score: number;
  final_review?: Finding["final_review"];
  impact?: Finding["impact"];
  shortHeadline: string;
  whyItMatters: string;
}

export function LawKindList({
  kind,
  items,
}: {
  kind: string;
  items: LawKindListItem[];
}) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? items : items.slice(0, INITIAL_LIMIT);
  const remaining = items.length - shown.length;

  return (
    <div>
      <div className="divide-y divide-[var(--line-soft)] border border-[var(--line)] bg-[var(--paper)]">
        {shown.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between gap-3 px-5 py-4 transition-colors hover:bg-[var(--surface-1)] sm:flex-row sm:items-start sm:gap-6"
          >
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                <SeverityBadge finding={item} />
                <VerdictBadge verdict={item.verdict} />
                <FinalReviewBadge status={item.final_review} />
                <span className="valyu-mono text-[11px] text-[var(--muted)]">
                  {formatInstrumentCode(item.instrument)} · {formatScore(item.score)}/10
                </span>
              </div>
              <h3 className="text-[16px] font-semibold leading-[1.35] text-[var(--ink)]">
                <Link
                  href={`/findings/${item.id}`}
                  className="text-[var(--ink)] hover:text-[var(--plum)] hover:underline"
                >
                  {item.shortHeadline}
                </Link>
              </h3>
              <div className="valyu-mono mt-1 truncate text-[12px] text-[var(--muted)]">
                {item.provision}
              </div>
              <p className="mt-1.5 text-[14px] leading-[1.52] text-[var(--body)]">
                {item.whyItMatters}
              </p>
            </div>

            <div className="shrink-0 sm:pt-1">
              <Link
                href={`/findings/${item.id}`}
                className="valyu-mono text-[11.5px] font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
              >
                Open →
              </Link>
            </div>
          </article>
        ))}
      </div>

      {items.length > INITIAL_LIMIT && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="valyu-mono border border-[var(--line)] bg-[var(--paper)] px-3.5 py-2 text-[11.5px] uppercase tracking-[0.06em] text-[var(--plum)] hover:border-[var(--plum)]"
          >
            {expanded
              ? `Show fewer (top ${INITIAL_LIMIT})`
              : `Show ${remaining} more in this group (${items.length} total)`}
          </button>
          <Link
            href={`/explore?track=law-in-force&kind=${encodeURIComponent(kind)}`}
            className="valyu-mono text-[11.5px] text-[var(--muted)] underline hover:text-[var(--plum)]"
          >
            Filter in Explorer →
          </Link>
        </div>
      )}
    </div>
  );
}
