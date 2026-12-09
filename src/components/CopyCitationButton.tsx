"use client";

import { useState } from "react";
import { buildCitationText } from "@/lib/format";
import type { Finding } from "@/lib/types";

export function CopyCitationButton({
  finding,
  compact = false,
}: {
  finding: Finding;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const citation = buildCitationText(finding);
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older or restricted clipboard environments
      const textarea = document.createElement("textarea");
      textarea.value = citation;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={
        compact
          ? "valyu-mono inline-flex items-center gap-1.5 border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1 text-[11px] uppercase tracking-[0.06em] text-[var(--slate)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
          : "valyu-mono inline-flex items-center gap-1.5 border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-[11.5px] uppercase tracking-[0.06em] text-[var(--slate)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
      }
    >
      {copied ? "Citation copied ✓" : "Copy citation"}
    </button>
  );
}
