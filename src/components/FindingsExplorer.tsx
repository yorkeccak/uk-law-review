"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  describeSeverity,
  formatInstrumentCode,
  formatKind,
  formatMethod,
  formatNumber,
  formatScore,
  formatTrack,
  getDisplayHeadline,
  getShortHeadline,
  getWhyItMatters,
  slugifyBill,
} from "@/lib/format";
import type { Finding } from "@/lib/types";
import { CopyCitationButton } from "./CopyCitationButton";
import { DownloadDataButtons } from "./DownloadDataButtons";
import { GlossaryText } from "./GlossaryText";
import {
  ConfidenceLadder,
  FinalReviewBadge,
  ImpactBadge,
  KindBadge,
  SeverityBadge,
  VerdictBadge,
} from "./ReviewBadge";

type SortKey = "score-desc" | "score-asc" | "provision-asc" | "verdict";

const PAGE_SIZE = 25;

function ExplorerRow({ finding }: { finding: Finding }) {
  const [isOpen, setIsOpen] = useState(false);
  const shortHeadline = getShortHeadline(finding);
  const fullHeadline = getDisplayHeadline(finding);
  const whyItMatters = getWhyItMatters(finding);
  const severity = describeSeverity(finding);
  const officialUrl = finding.bill_text_url || finding.url;
  const billSlug = finding.bill ? slugifyBill(finding.bill) : null;

  return (
    <div>
      <div className="grid grid-cols-1 items-start gap-3 px-5 py-4 transition-colors hover:bg-[var(--surface-1)] lg:grid-cols-[152px_1fr_175px_150px_76px] lg:gap-4">
        <div className="flex flex-wrap items-center gap-2 lg:flex-col lg:items-start lg:gap-1">
          <SeverityBadge finding={finding} />
          <span className="valyu-mono text-[10.5px] text-[var(--muted)]">
            Score {formatScore(finding.score)}/10
          </span>
        </div>

        <div className="min-w-0">
          <div className="text-[15px] font-semibold leading-[1.35] text-[var(--ink)]">
            <Link
              href={`/findings/${finding.id}`}
              className="text-[var(--ink)] transition-colors hover:text-[var(--plum)] hover:underline"
            >
              {shortHeadline}
            </Link>
          </div>
          <div className="valyu-mono mt-1 truncate text-[12px] text-[var(--muted)]">
            {finding.provision}
          </div>
        </div>

        <div className="hidden flex-col items-start gap-1.5 lg:flex">
          <KindBadge kind={finding.kind} track={finding.track} />
          {finding.track === "live-bill" && finding.bill && billSlug ? (
            <Link
              href={`/bills/${billSlug}`}
              className="valyu-mono text-[11px] text-[var(--plum-muted)] underline decoration-[var(--plum-200)] underline-offset-4 hover:text-[var(--plum)]"
            >
              {finding.bill}
            </Link>
          ) : (
            <span className="valyu-mono text-[11px] text-[var(--muted)]">
              {formatInstrumentCode(finding.instrument)}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 lg:flex-col lg:items-start">
          <VerdictBadge verdict={finding.verdict} />
          <FinalReviewBadge status={finding.final_review} />
        </div>

        <div className="flex items-center justify-start gap-2 pt-0.5 lg:justify-end">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            className="valyu-mono border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1 text-[10.5px] uppercase tracking-[0.06em] text-[var(--slate)] hover:border-[var(--plum)] hover:text-[var(--plum)]"
          >
            {isOpen ? "Hide" : "Peek"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-[var(--line-soft)] bg-[var(--surface-1)] px-5 py-5 sm:px-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line-soft)] pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-medium text-[var(--plum)]">
                {severity.explanation}
              </span>
              <ImpactBadge impact={finding.impact} />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/findings/${finding.id}`}
                className="valyu-mono border border-[var(--plum)] bg-[var(--plum)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-white hover:opacity-90"
              >
                Open full page →
              </Link>
              <CopyCitationButton finding={finding} compact />
              {officialUrl && (
                <a
                  href={officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="valyu-mono text-[11.5px] font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
                >
                  Official text ↗
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div>
              <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
                What is wrong
              </div>
              <p className="text-[14.5px] leading-[1.6] text-[var(--ink)]">
                <GlossaryText text={fullHeadline} />
              </p>
            </div>

            <div>
              <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Why it matters
              </div>
              <p className="text-[14.5px] leading-[1.6] text-[var(--body)]">
                <GlossaryText text={whyItMatters} />
              </p>
            </div>
          </div>

          {finding.fix && (
            <div className="mt-4 border border-[var(--plum-100)] bg-[var(--plum-50)] p-3.5">
              <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
                Proposed fix
              </div>
              <p className="text-[14px] leading-[1.55] text-[var(--ink)]">{finding.fix}</p>
            </div>
          )}

          <div className="mt-4 border-t border-[var(--line-soft)] pt-4">
            <ConfidenceLadder finding={finding} />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--muted)]">
            <span className="valyu-mono">
              ID: {finding.id} · Method: {formatMethod(finding.method)}
            </span>
            <Link
              href={`/findings/${finding.id}`}
              className="valyu-mono text-[11.5px] font-medium text-[var(--plum)] underline"
            >
              Read exact quotes &amp; lawyer details →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function FindingsExplorer({ findings }: { findings: Finding[] }) {
  const searchParams = useSearchParams();
  const initialTrack = searchParams.get("track") || "all";
  const initialKind = searchParams.get("kind") || "all";
  const initialBill = searchParams.get("bill") || "all";
  const initialVerdict = searchParams.get("verdict") || "all";

  const [query, setQuery] = useState("");
  const [trackFilter, setTrackFilter] = useState(initialTrack);
  const [kindFilter, setKindFilter] = useState(initialKind);
  const [billFilter, setBillFilter] = useState(initialBill);
  const [verdictFilter, setVerdictFilter] = useState(initialVerdict);
  const [reviewFilter, setReviewFilter] = useState("all");
  const [minScore, setMinScore] = useState(0);
  const [sortBy, setSortBy] = useState<SortKey>("score-desc");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const options = useMemo(() => {
    const tracks = Array.from(new Set(findings.map((f) => f.track))).sort();
    const kinds = Array.from(new Set(findings.map((f) => f.kind))).sort((a, b) =>
      formatKind(a).localeCompare(formatKind(b))
    );
    const verdicts = Array.from(new Set(findings.map((f) => f.verdict))).sort();

    const billCounts = new Map<string, number>();
    for (const f of findings) {
      if (f.bill) {
        billCounts.set(f.bill, (billCounts.get(f.bill) ?? 0) + 1);
      }
    }
    const bills = Array.from(billCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

    const maxScore = findings.reduce((max, f) => Math.max(max, Math.ceil(f.score)), 10);

    return { tracks, kinds, verdicts, bills, maxScore };
  }, [findings]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = findings.filter((f) => {
      if (trackFilter !== "all" && f.track !== trackFilter) {
        return false;
      }
      if (kindFilter !== "all" && f.kind !== kindFilter) {
        return false;
      }
      if (billFilter !== "all" && f.bill !== billFilter) {
        return false;
      }
      if (verdictFilter !== "all" && f.verdict !== verdictFilter) {
        return false;
      }
      if (reviewFilter === "survived" && f.final_review !== "survived") {
        return false;
      }
      if (reviewFilter === "fixed-or-known" && f.final_review !== "fixed-or-known") {
        return false;
      }
      if (reviewFilter === "active" && f.final_review === "fixed-or-known") {
        return false;
      }
      if (f.score < minScore) {
        return false;
      }
      if (q) {
        const haystack = [
          f.id,
          f.provision,
          f.title,
          f.headline,
          f.instrument,
          f.bill,
          f.kind,
          f.method,
          f.quote,
          f.other,
          f.origin,
          f.consequence,
          f.analysis,
          f.fix,
          f.status_note,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) {
          return false;
        }
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === "score-desc") {
        if (b.score !== a.score) {
          return b.score - a.score;
        }
        return a.provision.localeCompare(b.provision);
      }
      if (sortBy === "score-asc") {
        if (a.score !== b.score) {
          return a.score - b.score;
        }
        return a.provision.localeCompare(b.provision);
      }
      if (sortBy === "verdict") {
        if (a.verdict !== b.verdict) {
          return a.verdict.localeCompare(b.verdict);
        }
        return b.score - a.score;
      }
      return a.provision.localeCompare(b.provision);
    });

    return list;
  }, [
    findings,
    query,
    trackFilter,
    kindFilter,
    billFilter,
    verdictFilter,
    reviewFilter,
    minScore,
    sortBy,
  ]);

  const hasActiveFilters =
    query.trim() !== "" ||
    trackFilter !== "all" ||
    kindFilter !== "all" ||
    billFilter !== "all" ||
    verdictFilter !== "all" ||
    reviewFilter !== "all" ||
    minScore > 0;

  const resetFilters = () => {
    setQuery("");
    setTrackFilter("all");
    setKindFilter("all");
    setBillFilter("all");
    setVerdictFilter("all");
    setReviewFilter("all");
    setMinScore(0);
    setSortBy("score-desc");
    setVisibleCount(PAGE_SIZE);
  };

  const shown = filtered.slice(0, visibleCount);

  return (
    <section id="explorer" className="bg-[var(--paper)] py-10 sm:py-12">
      <div className="valyu-container">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <p className="text-[15px] text-[var(--body)]">
            Showing{" "}
            <strong className="valyu-mono text-[var(--plum)]">
              {formatNumber(filtered.length)}
            </strong>{" "}
            of {formatNumber(findings.length)} entries. Click any title for the full finding page,
            or click Peek for an inline summary.
          </p>

          <DownloadDataButtons
            findings={filtered}
            labelPrefix={hasActiveFilters ? "Export filtered" : "Download all"}
            filenameBase={
              hasActiveFilters
                ? "uk-statute-lint-filtered"
                : "uk-statute-lint-all-findings"
            }
            compact
          />
        </div>

        {/* Filter bar */}
        <div className="mb-6 border border-[var(--line)] bg-[var(--surface-1)] p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="md:col-span-2">
              <label
                htmlFor="explorer-search"
                className="valyu-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]"
              >
                Search laws, Bills, quotes, or plain-English summaries
              </label>
              <input
                id="explorer-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="e.g. Finance Act 2025, Health Bill, HMRC, Welsh..."
                className="w-full border border-[var(--line)] bg-[var(--paper)] px-3.5 py-2.5 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--faint)]"
              />
            </div>

            <div>
              <label
                htmlFor="explorer-track"
                className="valyu-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]"
              >
                Track
              </label>
              <select
                id="explorer-track"
                value={trackFilter}
                onChange={(e) => {
                  setTrackFilter(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full border border-[var(--line)] bg-[var(--paper)] px-3 py-2.5 text-[14px] text-[var(--ink)]"
              >
                <option value="all">All tracks (law in force + Bills)</option>
                {options.tracks.map((track) => (
                  <option key={track} value={track}>
                    {formatTrack(track)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="explorer-kind"
                className="valyu-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]"
              >
                Type of problem (kind)
              </label>
              <select
                id="explorer-kind"
                value={kindFilter}
                onChange={(e) => {
                  setKindFilter(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full border border-[var(--line)] bg-[var(--paper)] px-3 py-2.5 text-[14px] text-[var(--ink)]"
              >
                <option value="all">All problem types</option>
                {options.kinds.map((kind) => (
                  <option key={kind} value={kind}>
                    {formatKind(kind)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="explorer-bill"
                className="valyu-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]"
              >
                Bill in Parliament
              </label>
              <select
                id="explorer-bill"
                value={billFilter}
                onChange={(e) => {
                  setBillFilter(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full border border-[var(--line)] bg-[var(--paper)] px-3 py-2.5 text-[14px] text-[var(--ink)]"
              >
                <option value="all">All Bills ({options.bills.length})</option>
                {options.bills.map((bill) => (
                  <option key={bill.name} value={bill.name}>
                    {bill.name} [{bill.count}]
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="explorer-verdict"
                className="valyu-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]"
              >
                Verdict
              </label>
              <select
                id="explorer-verdict"
                value={verdictFilter}
                onChange={(e) => {
                  setVerdictFilter(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full border border-[var(--line)] bg-[var(--paper)] px-3 py-2.5 text-[14px] text-[var(--ink)]"
              >
                <option value="all">Confirmed and plausible</option>
                {options.verdicts.map((v) => (
                  <option key={v} value={v}>
                    {v === "CONFIRMED" ? "Confirmed" : "Plausible"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="explorer-review"
                className="valyu-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]"
              >
                Review status
              </label>
              <select
                id="explorer-review"
                value={reviewFilter}
                onChange={(e) => {
                  setReviewFilter(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full border border-[var(--line)] bg-[var(--paper)] px-3 py-2.5 text-[14px] text-[var(--ink)]"
              >
                <option value="all">All entries</option>
                <option value="survived">Independently reviewed only</option>
                <option value="active">Hide already fixed / known</option>
                <option value="fixed-or-known">Already fixed / known only</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="explorer-sort"
                className="valyu-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]"
              >
                Sort by
              </label>
              <select
                id="explorer-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="w-full border border-[var(--line)] bg-[var(--paper)] px-3 py-2.5 text-[14px] text-[var(--ink)]"
              >
                <option value="score-desc">Score: highest first</option>
                <option value="score-asc">Score: lowest first</option>
                <option value="provision-asc">Provision: A to Z</option>
                <option value="verdict">Verdict: confirmed first</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line-soft)] pt-4">
            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="explorer-min-score"
                className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]"
              >
                Minimum score:{" "}
                <strong className="text-[var(--ink)]">
                  {minScore === 0 ? "All levels" : `${minScore}+ / 10`}
                </strong>
              </label>
              <input
                id="explorer-min-score"
                type="range"
                min={0}
                max={options.maxScore}
                step={1}
                value={minScore}
                onChange={(e) => {
                  setMinScore(Number(e.target.value));
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-36 accent-[var(--plum)]"
              />
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="valyu-mono border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-[11px] uppercase tracking-[0.06em] text-[var(--plum)] hover:border-[var(--plum)]"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Results table */}
        <div className="border border-[var(--line)] bg-[var(--paper)]">
          <div className="hidden grid-cols-[152px_1fr_175px_150px_76px] gap-4 border-b border-[var(--line)] bg-[var(--surface-2)] px-5 py-3 lg:grid">
            <span className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
              Severity
            </span>
            <span className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
              Finding &amp; provision
            </span>
            <span className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
              Type &amp; source
            </span>
            <span className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
              Verification
            </span>
            <span className="valyu-mono text-right text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
              Preview
            </span>
          </div>

          {shown.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-[16px] text-[var(--body)]">
                No findings match the current filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="v-btn-secondary mt-4 px-4 py-2 text-[13.5px]"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[var(--line-soft)]">
              {shown.map((finding) => (
                <ExplorerRow key={finding.id} finding={finding} />
              ))}
            </div>
          )}
        </div>

        {filtered.length > visibleCount && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="v-btn-secondary px-5 py-3 text-[14px]"
            >
              Show next {Math.min(PAGE_SIZE, filtered.length - visibleCount)} findings
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(filtered.length)}
              className="valyu-mono px-4 py-3 text-[12px] uppercase tracking-[0.06em] text-[var(--plum)] hover:underline"
            >
              Show all {formatNumber(filtered.length)}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
