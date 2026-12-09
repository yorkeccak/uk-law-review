"use client";

import { Fragment, useId, useState } from "react";
import {
  GLOSSARY_PATTERN,
  lookupGlossaryTerm,
  type GlossaryEntry,
} from "@/lib/glossary";

function GlossaryTermSpan({
  label,
  entry,
}: {
  label: string;
  entry: GlossaryEntry;
}) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-describedby={open ? tooltipId : undefined}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        onBlur={() => setOpen(false)}
        className="inline cursor-help border-b border-dotted border-[var(--plum-muted)] font-inherit text-inherit transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
      >
        {label}
      </button>

      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute bottom-full left-1/2 z-40 mb-2 w-64 -translate-x-1/2 border border-[#17141A] bg-[#17141A] p-3 text-left font-sans text-[12.5px] font-normal leading-[1.48] text-white shadow-lg"
        >
          <span className="valyu-mono mb-1 block text-[10px] uppercase tracking-[0.08em] text-[#C7E04A]">
            {entry.title}
          </span>
          <span className="block text-[#E7E5EA]">{entry.definition}</span>
        </span>
      )}
    </span>
  );
}

/**
 * Renders plain prose with subtle inline glossary tooltips on the first
 * occurrence of each matched legal term per text block (to stay calm and readable).
 */
export function GlossaryText({ text }: { text: string }) {
  if (!text) {
    return null;
  }

  const seenTerms = new Set<string>();
  const parts: Array<{ text: string; entry?: GlossaryEntry }> = [];
  let lastIndex = 0;

  const pattern = new RegExp(GLOSSARY_PATTERN.source, "gi");
  for (const match of text.matchAll(pattern)) {
    const matchedText = match[0];
    const start = match.index ?? 0;
    const entry = lookupGlossaryTerm(matchedText);

    // Avoid matching lowercase "act" or "bill" when used as common verbs/nouns
    const requiresCaseMatch =
      matchedText.toLowerCase() === "act" ||
      matchedText.toLowerCase() === "acts" ||
      matchedText.toLowerCase() === "bill" ||
      matchedText.toLowerCase() === "bills" ||
      matchedText.toLowerCase() === "si" ||
      matchedText.toLowerCase() === "sis";

    const caseOk =
      !requiresCaseMatch ||
      matchedText[0] === matchedText[0].toUpperCase();

    if (entry && caseOk && !seenTerms.has(entry.term)) {
      if (start > lastIndex) {
        parts.push({ text: text.slice(lastIndex, start) });
      }
      parts.push({ text: matchedText, entry });
      seenTerms.add(entry.term);
      lastIndex = start + matchedText.length;
    }
  }

  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex) });
  }

  return (
    <>
      {parts.map((part, idx) =>
        part.entry ? (
          <GlossaryTermSpan key={`${part.entry.term}-${idx}`} label={part.text} entry={part.entry} />
        ) : (
          <Fragment key={idx}>{part.text}</Fragment>
        )
      )}
    </>
  );
}
