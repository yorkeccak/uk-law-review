import Link from "next/link";
import { formatInstrumentCode, getDisplayHeadline } from "@/lib/format";
import type { Finding } from "@/lib/types";

const CONCEPTS = [
  {
    term: "Act of Parliament",
    plain:
      "A law passed by both Houses of Parliament and signed off by the King. Once passed, even an obvious typo stays on the statute book until Parliament amends it.",
  },
  {
    term: "Bill",
    plain:
      "A draft law still moving through the Commons and Lords. MPs and peers can fix drafting errors with a quick amendment before it becomes an Act.",
  },
  {
    term: "Statutory instrument (SI)",
    plain:
      "Secondary law written by government ministers using powers granted by an Act. Ministers issue thousands of SIs, often editing older Acts directly.",
  },
  {
    term: "Cross-reference",
    plain:
      "When one legal rule points to another by number, like 'see section 86(1)(c)'. If an amendment renumbers or deletes the target, the pointer breaks.",
  },
  {
    term: "In force / commenced",
    plain:
      "Passing a law does not always switch it on. A provision only applies to real people once it is 'commenced' (brought into force), sometimes years later or never.",
  },
  {
    term: "legislation.gov.uk & purposive reading",
    plain:
      "legislation.gov.uk is the UK's official statute database. 'A court would read it purposively' means judges can usually fix an obvious typo when the intended meaning is clear, so most errors mean the written text is wrong rather than that the law is void.",
  },
];

export function LawPrimerSection({
  workedExample,
}: {
  workedExample: Finding | null;
}) {
  const isTcgaExample = workedExample?.id === "17ec5e1601";

  return (
    <section
      id="law-in-60s"
      className="scroll-mt-28 border-b border-[var(--line)] bg-[var(--paper)] py-16 sm:py-20"
    >
      <div className="valyu-container">
        <div className="mb-10 max-w-[700px]">
          <div className="valyu-eyebrow mb-3">Quick Guide</div>
          <h2 className="valyu-serif text-[34px] text-[var(--ink)] sm:text-[42px]">
            Law in 60 seconds.
          </h2>
          <p className="mt-3 text-[16px] leading-[1.58] text-[var(--body)]">
            No legal background required. Six terms explain almost everything on this site, and you
            can also hover or tap any dotted term anywhere in the site for a quick definition.
          </p>
        </div>

        {/* 6 plain-English concept cards */}
        <div className="grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {CONCEPTS.map((item, idx) => (
            <div key={item.term} className="bg-[var(--paper)] p-6">
              <div className="valyu-mono mb-2 text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                0{idx + 1}
              </div>
              <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                {item.term}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.58] text-[var(--body)]">{item.plain}</p>
            </div>
          ))}
        </div>

        {/* Worked visual example from a real finding in data/findings.json */}
        {workedExample && (
          <div className="mt-10 border border-[var(--line)] bg-[var(--surface-1)] p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="valyu-mono mb-1.5 text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                  Worked example from our findings
                </div>
                <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  What a broken cross-reference actually looks like.
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={`/findings/${workedExample.id}`}
                  className="valyu-mono text-[12px] font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
                >
                  Open full finding →
                </Link>
                {workedExample.url && (
                  <a
                    href={workedExample.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="valyu-mono text-[12px] font-medium text-[var(--slate)] underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--plum)]"
                  >
                    legislation.gov.uk ({formatInstrumentCode(workedExample.instrument)}) ↗
                  </a>
                )}
              </div>
            </div>

            {isTcgaExample ? (
              <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1.15fr_auto_1fr_1fr]">
                {/* Box 1: Real text on the statute book */}
                <div className="flex flex-col justify-between border border-[var(--line)] border-l-[3px] border-l-[var(--plum)] bg-[var(--paper)] p-5">
                  <div>
                    <div className="valyu-mono mb-2 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
                      1. Exact words in the Act
                    </div>
                    <div className="valyu-mono mb-2 text-[11px] text-[var(--muted)]">
                      <Link
                        href={`/findings/${workedExample.id}`}
                        className="underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--plum)]"
                      >
                        {workedExample.provision}
                      </Link>
                    </div>
                    <p className="valyu-mono text-[12.5px] leading-[1.65] text-[var(--ink)]">
                      &ldquo;...if the condition in{" "}
                      <mark className="border border-[var(--plum)] bg-[var(--plum-50)] px-1.5 py-0.5 font-semibold text-[var(--plum)]">
                        section 86(1)(e)
                      </mark>{" "}
                      (settlor domiciled in the United Kingdom) had been met in the earlier
                      year...&rdquo;
                    </p>
                  </div>
                  <p className="mt-3 text-[13px] text-[var(--body)]">
                    Inserted by Finance Act 2025 to give formerly non-domiciled trust settlors loss
                    relief.
                  </p>
                </div>

                {/* Monoline connector arrow */}
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center lg:flex"
                >
                  <svg width="44" height="24" viewBox="0 0 44 24" fill="none">
                    <line
                      x1="0"
                      y1="12"
                      x2="34"
                      y2="12"
                      stroke="var(--plum)"
                      strokeWidth="1.5"
                      className="v-flow"
                    />
                    <polyline
                      points="28,6 36,12 28,18"
                      stroke="var(--plum)"
                      strokeWidth="1.5"
                      fill="none"
                    />
                  </svg>
                </div>

                {/* Box 2: What the broken reference actually points at */}
                <div className="flex flex-col justify-between border border-[var(--line)] bg-[var(--paper)] p-5">
                  <div>
                    <div className="valyu-mono mb-2 text-[10.5px] uppercase tracking-[0.08em] text-[var(--copper)]">
                      2. Where section 86(1)(e) actually points
                    </div>
                    <p className="valyu-mono text-[12.5px] leading-[1.65] text-[var(--slate)]">
                      &ldquo;...by virtue of disposals of any of the settled property originating
                      from the settlor, there is an amount on which the trustees would be chargeable
                      to tax...&rdquo;
                    </p>
                  </div>
                  <p className="mt-3 text-[13px] text-[var(--body)]">
                    Nothing about domicile at all. Read literally, the tax relief can never trigger
                    for the people it was written for.
                  </p>
                </div>

                {/* Box 3: What it should say */}
                <div className="flex flex-col justify-between border border-[#17141A] bg-[#17141A] p-5 text-white">
                  <div>
                    <div className="valyu-mono mb-2 text-[10.5px] uppercase tracking-[0.08em] text-[#C7E04A]">
                      3. What it should say
                    </div>
                    <p className="valyu-mono text-[13px] leading-[1.65] text-white">
                      <span className="bg-[#C7E04A] px-1.5 py-0.5 font-semibold text-[#2C3400]">
                        section 86(1)(c)
                      </span>
                    </p>
                    <p className="mt-3 text-[13.5px] leading-[1.58] text-[#CBC8D0]">
                      That is where the UK domicile rule actually sat before Finance Act 2025
                      deleted it in the very same Schedule.
                    </p>
                  </div>
                  <p className="mt-3 border-t border-[#2C2830] pt-3 text-[12.5px] text-[#9A96A0]">
                    A judge would likely fix this by purposive reading, so the relief is not lost,
                    but taxpayers have to rely on that rescue.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="border border-[var(--line)] bg-[var(--paper)] p-5">
                  <div className="valyu-mono mb-2 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
                    1. Printed text ({workedExample.provision})
                  </div>
                  <p className="valyu-mono text-[12.5px] leading-[1.6] text-[var(--ink)]">
                    {workedExample.quote}
                  </p>
                </div>
                <div className="border border-[var(--line)] bg-[var(--paper)] p-5">
                  <div className="valyu-mono mb-2 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    2. What it points at
                  </div>
                  <p className="valyu-mono text-[12.5px] leading-[1.6] text-[var(--body)]">
                    {workedExample.other || workedExample.consequence}
                  </p>
                </div>
                <div className="border border-[#17141A] bg-[#17141A] p-5 text-white">
                  <div className="valyu-mono mb-2 text-[10.5px] uppercase tracking-[0.08em] text-[#C7E04A]">
                    3. Plain-English meaning
                  </div>
                  <p className="text-[14px] leading-[1.6] text-[#CBC8D0]">
                    {getDisplayHeadline(workedExample)}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
