"use client";

import { useState } from "react";
import { formatInstrumentCode, formatNumber } from "@/lib/format";
import type { AuditStats } from "@/lib/types";
import { GlossaryText } from "./GlossaryText";

export function StatuteBookSection({
  analytics,
}: {
  analytics?: AuditStats["analytics"];
}) {
  const mvp = analytics?.ministers_vs_parliament;
  const mostAmended = analytics?.most_amended_instruments;

  const series = mvp?.series ?? [];
  const peakPoint = series.reduce(
    (best, pt) => (pt.si_share > best.si_share ? pt : best),
    series[0] ?? { year: 2019, by_acts: 0, by_sis: 0, si_share: 0 }
  );

  const [mode, setMode] = useState<"counts" | "share">("counts");
  const [activeYear, setActiveYear] = useState<number>(peakPoint.year);

  if (!mvp && (!mostAmended || mostAmended.length === 0)) {
    return null;
  }

  const activePoint =
    series.find((p) => p.year === activeYear) ?? series[series.length - 1] ?? null;

  const maxTotal = series.reduce((max, p) => Math.max(max, p.by_acts + p.by_sis), 1);

  const maxAmended = (mostAmended ?? []).reduce(
    (max, item) => Math.max(max, item.textual_amendments),
    1
  );

  const peakPct = Math.round(peakPoint.si_share * 100);
  const peakIdx = series.findIndex((p) => p.year === peakPoint.year);

  const chartW = 860;
  const chartH = 310;
  const padL = 54;
  const padR = 16;
  const padT = 28;
  const padB = 34;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;
  const stepX = series.length > 0 ? plotW / series.length : plotW;
  const barW = Math.max(6, stepX * 0.72);

  return (
    <section
      id="statute-book"
      className="scroll-mt-28 border-b border-[var(--line)] bg-[var(--surface-3)] py-20"
    >
      <div className="valyu-container">
        <div className="mb-10 max-w-[740px]">
          <div className="valyu-eyebrow mb-3">Why Mistakes Creep In</div>
          <h2 className="valyu-serif text-[36px] text-[var(--ink)] sm:text-[44px]">
            The statute book in numbers.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.58] text-[var(--body)]">
            UK laws are not written once and left alone. They are patched thousands of times a year,
            often by government ministers rather than full Acts of Parliament. The heavier the
            editing traffic, the easier it is for cross-references to break.
          </p>
        </div>

        {/* Part 1: Ministers vs Parliament chart */}
        {mvp && series.length > 0 && (
          <div className="mb-10 border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-8">
            {/* One-line plain-English takeaway right above the chart */}
            <div className="mb-6 border border-[var(--line-plum)] border-l-[3px] border-l-[var(--plum)] bg-[var(--plum-50)] px-5 py-3.5">
              <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
                Key takeaway
              </div>
              <p className="text-[16px] font-semibold leading-[1.45] text-[var(--ink)]">
                In {peakPoint.year}, government ministers made {peakPct}% of all text edits to
                Acts of Parliament ({formatNumber(peakPoint.by_sis)} via statutory instruments vs{" "}
                {formatNumber(peakPoint.by_acts)} via Acts).
              </p>
            </div>

            <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div className="max-w-[700px]">
                <div className="valyu-mono mb-1.5 text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                  Ministers vs Parliament ({series[0].year}-{series[series.length - 1].year})
                </div>
                <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--ink)]">
                  How often ministers rewrite Parliament&apos;s Acts each year.
                </h3>
                <p className="mt-2 text-[15px] leading-[1.58] text-[var(--body)]">
                  <GlossaryText text={mvp.headline} />
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Chart view mode"
                className="inline-flex shrink-0 border border-[var(--line)] bg-[var(--surface-1)]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "counts"}
                  onClick={() => setMode("counts")}
                  className={
                    mode === "counts"
                      ? "valyu-mono bg-[var(--plum)] px-3.5 py-2 text-[11px] uppercase tracking-[0.06em] text-white"
                      : "valyu-mono px-3.5 py-2 text-[11px] uppercase tracking-[0.06em] text-[var(--slate)] hover:text-[var(--plum)]"
                  }
                >
                  Total edits
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "share"}
                  onClick={() => setMode("share")}
                  className={
                    mode === "share"
                      ? "valyu-mono bg-[var(--plum)] px-3.5 py-2 text-[11px] uppercase tracking-[0.06em] text-white"
                      : "valyu-mono px-3.5 py-2 text-[11px] uppercase tracking-[0.06em] text-[var(--slate)] hover:text-[var(--plum)]"
                  }
                >
                  Ministers&apos; share (%)
                </button>
              </div>
            </div>

            {/* Interactive readout bar */}
            {activePoint && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border border-[var(--line-soft)] bg-[var(--surface-1)] px-4 py-3">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <span className="valyu-mono text-[14px] font-medium text-[var(--ink)]">
                    {activePoint.year}
                  </span>
                  <span className="flex items-center gap-2 text-[13.5px] text-[var(--body)]">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2.5 w-2.5 bg-[var(--plum)]"
                    />
                    Rewritten by ministers (SIs):{" "}
                    <strong className="valyu-mono text-[var(--ink)]">
                      {formatNumber(activePoint.by_sis)}
                    </strong>
                  </span>
                  <span className="flex items-center gap-2 text-[13.5px] text-[var(--body)]">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2.5 w-2.5 bg-[var(--plum-200)]"
                    />
                    Rewritten by Parliament (Acts):{" "}
                    <strong className="valyu-mono text-[var(--ink)]">
                      {formatNumber(activePoint.by_acts)}
                    </strong>
                  </span>
                </div>
                <span className="valyu-mono border border-[#17141A] bg-[#17141A] px-2.5 py-1 text-[11.5px] font-medium text-[#C7E04A]">
                  Ministers&apos; share: {(activePoint.si_share * 100).toFixed(1)}%
                </span>
              </div>
            )}

            {/* SVG chart */}
            <div className="overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="h-auto w-full min-w-[640px]"
                role="img"
                aria-label="Yearly textual amendments to UK Public General Acts split between Acts and statutory instruments"
              >
                {(mode === "counts"
                  ? [0, 0.25, 0.5, 0.75, 1].map((f) => ({
                      y: padT + plotH * (1 - f),
                      label: formatNumber(Math.round(maxTotal * f)),
                    }))
                  : [0, 0.25, 0.5, 0.75, 1].map((f) => ({
                      y: padT + plotH * (1 - f),
                      label: `${Math.round(f * 100)}%`,
                    }))
                ).map((tick) => (
                  <g key={tick.label}>
                    <line
                      x1={padL}
                      y1={tick.y}
                      x2={chartW - padR}
                      y2={tick.y}
                      stroke="var(--line)"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={tick.y + 4}
                      textAnchor="end"
                      fill="var(--muted)"
                      fontFamily="var(--font-mono), monospace"
                      fontSize="10"
                    >
                      {tick.label}
                    </text>
                  </g>
                ))}

                {mode === "share" && (
                  <g>
                    <line
                      x1={padL}
                      y1={padT + plotH * 0.5}
                      x2={chartW - padR}
                      y2={padT + plotH * 0.5}
                      stroke="var(--plum-muted)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={padL + 6}
                      y={padT + plotH * 0.5 - 5}
                      fill="var(--plum-muted)"
                      fontFamily="var(--font-mono), monospace"
                      fontSize="9.5"
                    >
                      50% line (ministers exceed Parliament above this)
                    </text>
                  </g>
                )}

                {series.map((pt, idx) => {
                  const x = padL + idx * stepX + (stepX - barW) / 2;
                  const isSelected = pt.year === activeYear;
                  const showLabel =
                    pt.year % 5 === 0 ||
                    idx === 0 ||
                    idx === series.length - 1 ||
                    pt.year === peakPoint.year;

                  if (mode === "counts") {
                    const siH = (pt.by_sis / maxTotal) * plotH;
                    const actH = (pt.by_acts / maxTotal) * plotH;
                    const siY = padT + plotH - siH;
                    const actY = siY - actH;

                    return (
                      <g
                        key={pt.year}
                        onMouseEnter={() => setActiveYear(pt.year)}
                        onClick={() => setActiveYear(pt.year)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={padL + idx * stepX}
                          y={padT}
                          width={stepX}
                          height={plotH}
                          fill={isSelected ? "var(--surface-2)" : "transparent"}
                        />
                        <rect
                          x={x}
                          y={actY}
                          width={barW}
                          height={Math.max(0, actH)}
                          fill="var(--plum-200)"
                        />
                        <rect
                          x={x}
                          y={siY}
                          width={barW}
                          height={Math.max(0, siH)}
                          fill={isSelected ? "#5E3454" : "var(--plum)"}
                        />
                        {pt.year === peakPoint.year && (
                          <rect
                            x={x}
                            y={Math.max(padT, actY - 6)}
                            width={barW}
                            height={3}
                            fill="#C7E04A"
                          />
                        )}
                        {showLabel && (
                          <text
                            x={x + barW / 2}
                            y={chartH - 12}
                            textAnchor="middle"
                            fill={isSelected ? "var(--ink)" : "var(--muted)"}
                            fontFamily="var(--font-mono), monospace"
                            fontSize="10"
                            fontWeight={isSelected ? "600" : "400"}
                          >
                            {pt.year}
                          </text>
                        )}
                      </g>
                    );
                  }

                  const shareH = pt.si_share * plotH;
                  const shareY = padT + plotH - shareH;
                  return (
                    <g
                      key={pt.year}
                      onMouseEnter={() => setActiveYear(pt.year)}
                      onClick={() => setActiveYear(pt.year)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={padL + idx * stepX}
                        y={padT}
                        width={stepX}
                        height={plotH}
                        fill={isSelected ? "var(--surface-2)" : "transparent"}
                      />
                      <rect
                        x={x}
                        y={shareY}
                        width={barW}
                        height={Math.max(0, shareH)}
                        fill={pt.si_share >= 0.5 ? "#5E3454" : "var(--plum-300)"}
                      />
                      {pt.year === peakPoint.year && (
                        <rect
                          x={x}
                          y={Math.max(padT, shareY - 6)}
                          width={barW}
                          height={3}
                          fill="#C7E04A"
                        />
                      )}
                      {showLabel && (
                        <text
                          x={x + barW / 2}
                          y={chartH - 12}
                          textAnchor="middle"
                          fill={isSelected ? "var(--ink)" : "var(--muted)"}
                          fontFamily="var(--font-mono), monospace"
                          fontSize="10"
                          fontWeight={isSelected ? "600" : "400"}
                        >
                          {pt.year}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Peak year callout label */}
                {peakIdx >= 0 && (
                  <text
                    x={Math.min(
                      chartW - padR - 4,
                      padL + peakIdx * stepX + stepX / 2
                    )}
                    y={16}
                    textAnchor="middle"
                    fill="var(--plum)"
                    fontFamily="var(--font-mono), monospace"
                    fontSize="10"
                    fontWeight="600"
                  >
                    {peakPoint.year} peak: {peakPct}% by ministers
                  </text>
                )}
              </svg>
            </div>

            <p className="mt-4 border-t border-[var(--line-soft)] pt-4 text-[13px] leading-[1.58] text-[var(--muted)]">
              <strong className="text-[var(--slate)]">Source &amp; method:</strong>{" "}
              {mvp.description} Hover or click any year bar to inspect exact counts.
            </p>
          </div>
        )}

        {/* Part 2: Most amended instruments */}
        {mostAmended && mostAmended.length > 0 && (
          <div className="border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <div className="valyu-mono mb-2 text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                  Most Heavily Edited Laws
                </div>
                <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  The {mostAmended.length} most-rewritten UK laws.
                </h3>
                <p className="mt-1 text-[14.5px] text-[var(--body)]">
                  Tax, financial regulation, and student-support rules are patched thousands of
                  times, creating dense layers of cross-references.
                </p>
              </div>
              <span className="valyu-mono text-[11.5px] text-[var(--muted)]">
                Text edits on legislation.gov.uk
              </span>
            </div>

            <ol className="divide-y divide-[var(--line-soft)] border-t border-[var(--line-soft)]">
              {mostAmended.map((item, idx) => {
                const widthPct = Math.max(4, (item.textual_amendments / maxAmended) * 100);
                return (
                  <li
                    key={item.id}
                    className="grid grid-cols-1 items-center gap-3 py-3.5 md:grid-cols-[36px_1fr_220px_110px]"
                  >
                    <span className="valyu-mono text-[12px] text-[var(--muted)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <a
                        href={`https://www.legislation.gov.uk/${item.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--ink)] underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--plum)] hover:decoration-[var(--plum)]"
                      >
                        {item.title}
                      </a>
                      <span className="valyu-mono ml-2.5 text-[11px] text-[var(--muted)]">
                        {formatInstrumentCode(item.id)}
                      </span>
                    </div>
                    <div className="h-3 w-full bg-[var(--line-soft)]">
                      <div
                        className="h-full"
                        style={{
                          width: `${widthPct}%`,
                          backgroundColor: idx < 2 ? "var(--plum)" : "var(--plum-300)",
                        }}
                      />
                    </div>
                    <div className="valyu-mono text-left text-[13.5px] font-medium text-[var(--ink)] md:text-right">
                      {formatNumber(item.textual_amendments)} edits
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
