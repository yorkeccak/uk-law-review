"use client";

import { findingsToCsv, formatNumber } from "@/lib/format";
import type { Finding } from "@/lib/types";

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function DownloadDataButtons({
  findings,
  labelPrefix = "Download",
  filenameBase = "uk-statute-lint-findings",
  compact = false,
}: {
  findings: Finding[];
  labelPrefix?: string;
  filenameBase?: string;
  compact?: boolean;
}) {
  const handleCsv = () => {
    const csv = findingsToCsv(findings);
    triggerDownload(`${filenameBase}.csv`, csv, "text/csv;charset=utf-8");
  };

  const handleJson = () => {
    const json = JSON.stringify(findings, null, 2);
    triggerDownload(`${filenameBase}.json`, json, "application/json;charset=utf-8");
  };

  const btnClass = compact
    ? "valyu-mono inline-flex items-center gap-1.5 border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-[11px] uppercase tracking-[0.06em] text-[var(--slate)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
    : "v-btn-secondary px-4 py-2.5 text-[13.5px]";

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button type="button" onClick={handleCsv} className={btnClass}>
        {labelPrefix} CSV ({formatNumber(findings.length)}) ↓
      </button>
      <button type="button" onClick={handleJson} className={btnClass}>
        {labelPrefix} JSON ({formatNumber(findings.length)}) ↓
      </button>
    </div>
  );
}
