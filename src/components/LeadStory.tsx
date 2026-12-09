"use client";

import { useState } from "react";
import {
  buildConfidenceLadder,
  describeSeverity,
  formatMethod,
  formatScore,
  getDisplayHeadline,
} from "@/lib/format";
import type { Finding } from "@/lib/types";
import { CopyCitationButton } from "./CopyCitationButton";
import { GlossaryText } from "./GlossaryText";
import { FinalReviewBadge, VerdictBadge } from "./ReviewBadge";

interface StoryBeat {
  step: string;
  label: string;
  text: string;
}

function buildLeadStoryBeats(finding: Finding): StoryBeat[] {
  // Bespoke plain-English 4-beat narrative for the child barring list gap
  if (finding.id === "e668a7b840") {
    return [
      {
        step: "01",
        label: "What the rule is meant to do",
        text: "People convicted of serious child sex offences are put straight onto the Disclosure and Barring Service's children's barred list, which makes it a crime for them to work or volunteer with children. The offences that trigger this are named one by one, by section number, in regulations made in 2009.",
      },
      {
        step: "02",
        label: "What the law actually says",
        text: "Since April 2017 it has been a crime for an adult to send a child a sexual message (Sexual Offences Act 2003 section 15A). That section has never been added to the list. The grooming offences either side of it (sections 14 and 15) are on it. The Great Britain list was last updated in 2016 and the Northern Ireland list in 2012.",
      },
      {
        step: "03",
        label: "Why that matters",
        text: "A conviction for sexually messaging a child does not trigger the automatic bar. The person can still be barred if an employer, the police or a regulator refers them, and the conviction still shows on an enhanced DBS check, but anyone who is never referred or never checked, such as many volunteers, can slip through.",
      },
      {
        step: "04",
        label: "What should happen",
        text: "The Home Office can add section 15A, and the Northern Ireland equivalents, to the barring regulations with a short statutory instrument. The same update should add the new child rape offences that start in March 2027, which are also missing.",
      },
    ];
  }
  // Bespoke plain-English 4-beat narrative for the known score-10 HL Bill 65 print swap
  if (finding.id === "d3d4d006b0") {
    return [
      {
        step: "01",
        label: "What the rule is meant to do",
        text: "Clause 44 of the Immigration and Asylum Bill lets the Home Secretary refuse or revoke modern slavery leave if a person made their claim in bad faith. In the Commons committee, MPs agreed wording that adds a new subsection (6A) pointing to the refusal powers in subsection (7).",
      },
      {
        step: "02",
        label: "What the printed text actually says",
        text: "When the Bill was printed for the House of Lords (HL Bill 65), the two numbers were flipped. Instead of '(6A) Subsection (7) also applies...', the Lords print says '(7) Subsection (6A) also applies...'.",
      },
      {
        step: "03",
        label: "Why that breaks it",
        text: "Read literally, the bad-faith disqualification triggers a subsection (6A) that does not exist anywhere in the Act, so it does nothing. At the same time, section 65 of the Nationality and Borders Act 2022 ends up with two different subsections both numbered (7).",
      },
      {
        step: "04",
        label: "What should happen",
        text: "Because the official Commons committee record proves what MPs actually agreed, parliamentary clerks can fix it as a printing error, or the Government can table a one-line amendment before the Bill finishes in the Lords.",
      },
    ];
  }

  // Generic dynamic 4-beat structure if findings.json changes to a different top finding
  return [
    {
      step: "01",
      label: "What the rule is meant to do",
      text: getDisplayHeadline(finding),
    },
    {
      step: "02",
      label: "What the printed text actually says",
      text: finding.quote,
    },
    {
      step: "03",
      label: "Why that breaks it",
      text: finding.consequence,
    },
    {
      step: "04",
      label: "What should happen",
      text:
        finding.fix ||
        finding.status_note ||
        "Parliament or the relevant department can correct the text via a targeted technical amendment or correction slip.",
    },
  ];
}

export function LeadStory({ finding }: { finding: Finding | null }) {
  const [showLawyerView, setShowLawyerView] = useState(false);

  if (!finding) {
    return null;
  }

  const beats = buildLeadStoryBeats(finding);
  const severity = describeSeverity(finding);
  const ladder = buildConfidenceLadder(finding);
  const isBill = finding.track === "live-bill";
  const officialUrl = finding.bill_text_url || finding.url;
  const isHlBill65 = finding.id === "d3d4d006b0";

  return (
    <section
      id="lead-finding"
      className="scroll-mt-28 border-b border-[var(--line)] bg-[var(--surface-3)] py-16 sm:py-20"
    >
      <div className="valyu-container">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <div className="valyu-eyebrow mb-3">Lead Story</div>
            <h2 className="valyu-serif text-[34px] text-[var(--ink)] sm:text-[44px]">
              {isHlBill65
                ? "The Bill printed for the House of Lords does not match what MPs voted for."
                : isBill
                  ? "A live error in a Bill currently before Parliament."
                  : "Our highest-ranked error in active UK law."}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="valyu-mono border border-[#17141A] bg-[#17141A] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[#C7E04A]">
              {severity.shortLabel}
            </span>
            <FinalReviewBadge status={finding.final_review} />
            <VerdictBadge verdict={finding.verdict} />
          </div>
        </div>

        <article className="border border-[var(--line)] bg-[var(--paper)]">
          {/* Top summary banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] bg-[#3C1F35] px-6 py-4 text-white sm:px-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="valyu-mono text-[11px] uppercase tracking-[0.1em] text-[#C7E04A]">
                {finding.bill || finding.instrument}
              </span>
              <span className="text-[14px] text-[#E7E5EA]">{finding.provision}</span>
            </div>
            {officialUrl && (
              <a
                href={officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="valyu-mono text-[12px] text-white underline decoration-white/40 underline-offset-4 hover:decoration-[#C7E04A]"
              >
                Read official text ↗
              </a>
            )}
          </div>

          {/* Visual side-by-side comparison for the HL Bill 65 print swap */}
          {isHlBill65 && (
            <div className="grid grid-cols-1 border-b border-[var(--line)] bg-[var(--surface-1)] md:grid-cols-2 md:divide-x md:divide-[var(--line)]">
              <div className="p-6 sm:px-8">
                <div className="valyu-mono mb-2 text-[11px] uppercase tracking-[0.08em] text-[var(--plum)]">
                  What MPs agreed (Commons committee amendment 118)
                </div>
                <div className="valyu-mono border border-[var(--line)] bg-[var(--paper)] p-4 text-[13.5px] leading-[1.6] text-[var(--ink)]">
                  <span className="bg-[#C7E04A] px-1.5 py-0.5 font-semibold text-[#2C3400]">
                    (6A)
                  </span>{" "}
                  Subsection{" "}
                  <span className="bg-[#C7E04A] px-1.5 py-0.5 font-semibold text-[#2C3400]">
                    (7)
                  </span>{" "}
                  also applies if the Secretary of State is satisfied that the person has claimed in
                  bad faith...
                </div>
                <p className="mt-2.5 text-[13px] text-[var(--body)]">
                  Creates a new rule (6A) that switches on the existing refusal powers in (7).
                </p>
              </div>

              <div className="border-t border-[var(--line)] p-6 sm:px-8 md:border-t-0">
                <div className="valyu-mono mb-2 text-[11px] uppercase tracking-[0.08em] text-[var(--copper)]">
                  What the Lords print actually says (HL Bill 65)
                </div>
                <div className="valyu-mono border border-[var(--line)] bg-[var(--paper)] p-4 text-[13.5px] leading-[1.6] text-[var(--ink)]">
                  <span className="border border-[var(--plum)] bg-[var(--plum-50)] px-1.5 py-0.5 font-semibold text-[var(--plum)]">
                    (7)
                  </span>{" "}
                  Subsection{" "}
                  <span className="border border-[var(--plum)] bg-[var(--plum-50)] px-1.5 py-0.5 font-semibold text-[var(--plum)]">
                    (6A)
                  </span>{" "}
                  also applies if the Secretary of State is satisfied that the person has claimed in
                  bad faith...
                </div>
                <p className="mt-2.5 text-[13px] text-[var(--body)]">
                  Points at a subsection (6A) that does not exist, and creates a second subsection
                  (7).
                </p>
              </div>
            </div>
          )}

          {/* 4-beat plain-English short story */}
          <div className="grid grid-cols-1 gap-px bg-[var(--line)] md:grid-cols-2 lg:grid-cols-4">
            {beats.map((beat) => (
              <div key={beat.step} className="bg-[var(--paper)] p-6">
                <div className="valyu-mono mb-2 text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                  {beat.step} · {beat.label}
                </div>
                <p className="text-[14.5px] leading-[1.6] text-[var(--slate)]">
                  <GlossaryText text={beat.text} />
                </p>
              </div>
            ))}
          </div>

          {/* Confidence ladder + collapsed For lawyers toggle */}
          <div className="border-t border-[var(--line)] bg-[var(--surface-1)] px-6 py-5 sm:px-8">
            <div className="mb-4">
              <div className="valyu-mono mb-2.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                How sure are we
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {ladder.map((step) => (
                  <div
                    key={step.label}
                    className={
                      step.state === "passed"
                        ? "border border-[var(--plum-100)] bg-[var(--paper)] px-3 py-2"
                        : "border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2"
                    }
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="valyu-mono text-[11px] font-medium text-[var(--ink)]">
                        {step.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={
                          step.state === "passed"
                            ? "valyu-mono text-[11px] text-[var(--plum)]"
                            : "valyu-mono text-[11px] text-[var(--muted)]"
                        }
                      >
                        {step.state === "passed" ? "✓" : "·"}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[12px] text-[var(--body)]">{step.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-soft)] pt-4">
              <button
                type="button"
                onClick={() => setShowLawyerView((prev) => !prev)}
                aria-expanded={showLawyerView}
                className="valyu-mono inline-flex items-center gap-2 border border-[var(--line)] bg-[var(--paper)] px-3.5 py-2 text-[11.5px] font-medium uppercase tracking-[0.06em] text-[var(--plum)] transition-colors hover:border-[var(--plum)]"
              >
                {showLawyerView
                  ? "Hide legal details & quotes ⌃"
                  : "For lawyers: exact quotes, status & citation ⌄"}
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="valyu-mono text-[11px] text-[var(--muted)]">
                  Priority {formatScore(finding.score)}/10 · {formatMethod(finding.method)}
                </span>
                <CopyCitationButton finding={finding} compact />
              </div>
            </div>

            {showLawyerView && (
              <div className="mt-5 grid grid-cols-1 gap-5 border-t border-[var(--line)] pt-5 lg:grid-cols-2">
                <div className="space-y-4">
                  <div className="border border-[var(--line)] border-l-[3px] border-l-[var(--plum)] bg-[var(--paper)] p-4">
                    <div className="valyu-mono mb-1.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                      Exact wording in official print
                    </div>
                    <p className="valyu-mono text-[12.5px] leading-[1.6] text-[var(--ink)]">
                      {finding.quote}
                    </p>
                  </div>

                  {finding.fix && (
                    <div className="border border-[var(--plum-100)] bg-[var(--plum-50)] p-4">
                      <div className="valyu-mono mb-1.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
                        Proposed amendment text
                      </div>
                      <p className="text-[14px] leading-[1.55] text-[var(--ink)]">{finding.fix}</p>
                    </div>
                  )}
                </div>

                <div className="space-y-4 text-[14px]">
                  {finding.bill_stage && (
                    <div>
                      <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                        Parliamentary stage
                      </div>
                      <p className="text-[var(--ink)]">{finding.bill_stage}</p>
                    </div>
                  )}

                  {finding.status_note && (
                    <div>
                      <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                        Current status
                      </div>
                      <p className="leading-[1.6] text-[var(--ink)]">
                        <GlossaryText text={finding.status_note} />
                      </p>
                    </div>
                  )}

                  <div>
                    <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                      Technical analysis
                    </div>
                    <p className="whitespace-pre-line leading-[1.6] text-[var(--body)]">
                      <GlossaryText text={finding.analysis} />
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
