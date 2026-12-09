import {
  buildConfidenceLadder,
  describeSeverity,
  formatImpactLabel,
  formatKind,
  formatScore,
  formatTrack,
} from "@/lib/format";
import type { Finding } from "@/lib/types";

export function FinalReviewBadge({ status }: { status?: string }) {
  if (status === "survived") {
    return (
      <span className="valyu-mono inline-flex items-center gap-1.5 border border-[var(--plum)] bg-[var(--plum-50)] px-2 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--plum)]">
        <span aria-hidden="true">✓</span>
        Independently reviewed
      </span>
    );
  }
  if (status === "fixed-or-known") {
    return (
      <span className="valyu-mono inline-flex items-center gap-1.5 border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
        Already fixed / known
      </span>
    );
  }
  return null;
}

export function VerdictBadge({ verdict }: { verdict: string }) {
  const confirmed = verdict === "CONFIRMED";
  return (
    <span
      className={
        confirmed
          ? "valyu-mono inline-flex items-center border border-[var(--line)] bg-[var(--paper)] px-2 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink)]"
          : "valyu-mono inline-flex items-center border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--muted)]"
      }
    >
      {confirmed ? "Confirmed" : "Plausible"}
    </span>
  );
}

export function KindBadge({ kind, track }: { kind: string; track: string }) {
  const isStrong = kind === "strong";
  return (
    <span
      className={
        isStrong
          ? "valyu-mono inline-flex items-center border border-[var(--plum-100)] bg-[var(--plum-50)] px-2 py-1 text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--plum)]"
          : "valyu-mono inline-flex items-center border border-[var(--line)] bg-[var(--surface-1)] px-2 py-1 text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--slate)]"
      }
    >
      {track === "live-bill" ? formatKind(kind) : formatKind(kind)}
    </span>
  );
}

export function SeverityBadge({
  finding,
  showDetail = false,
}: {
  finding: Pick<Finding, "final_review" | "score" | "impact" | "track">;
  showDetail?: boolean;
}) {
  const sev = describeSeverity(finding);
  const badgeClass =
    sev.tier === "high"
      ? "valyu-mono inline-flex items-center border border-[#17141A] bg-[#17141A] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.05em] text-[#C7E04A]"
      : sev.tier === "moderate"
        ? "valyu-mono inline-flex items-center border border-[var(--plum)] bg-[var(--plum-50)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--plum)]"
        : sev.tier === "notable"
          ? "valyu-mono inline-flex items-center border border-[var(--line-plum)] bg-[var(--paper)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--slate)]"
          : "valyu-mono inline-flex items-center border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--muted)]";

  return (
    <span className={badgeClass} title={`${sev.explanation} (Score ${formatScore(finding.score)}/10)`}>
      {showDetail ? sev.explanation : sev.shortLabel}
    </span>
  );
}

export function ConfidenceLadder({ finding }: { finding: Finding }) {
  const steps = buildConfidenceLadder(finding);

  return (
    <div>
      <div className="valyu-mono mb-2 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
        How sure are we
      </div>
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {steps.map((step) => (
          <div
            key={step.label}
            className={
              step.state === "passed"
                ? "border border-[var(--plum-100)] bg-[var(--surface-1)] px-2.5 py-2"
                : step.state === "note"
                  ? "border border-[var(--line-plum)] bg-[var(--paper)] px-2.5 py-2"
                  : "border border-[var(--line-soft)] bg-[var(--surface-2)]/60 px-2.5 py-2"
            }
          >
            <div className="flex items-center justify-between gap-1">
              <span className="valyu-mono text-[10.5px] font-medium text-[var(--ink)]">
                {step.label}
              </span>
              <span
                aria-hidden="true"
                className={
                  step.state === "passed"
                    ? "valyu-mono text-[10.5px] text-[var(--plum)]"
                    : "valyu-mono text-[10.5px] text-[var(--muted)]"
                }
              >
                {step.state === "passed" ? "✓" : "·"}
              </span>
            </div>
            <div className="mt-0.5 text-[11.5px] leading-[1.35] text-[var(--body)]">
              {step.detail}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ImpactBadge({ impact }: { impact?: string }) {
  const label = formatImpactLabel(impact);
  if (!label) {
    return null;
  }
  const highOrMedium = impact === "high" || impact === "medium";
  return (
    <span
      className={
        highOrMedium
          ? "valyu-mono inline-flex items-center border border-[var(--line-plum)] bg-[var(--paper)] px-2 py-1 text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--plum-muted)]"
          : "valyu-mono inline-flex items-center border border-[var(--line)] bg-[var(--paper)] px-2 py-1 text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--muted)]"
      }
    >
      {label}
    </span>
  );
}

export function TrackTag({ finding }: { finding: Finding }) {
  return (
    <span className="valyu-mono inline-flex items-center border border-[var(--line)] bg-[var(--paper)] px-2 py-1 text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--body)]">
      {formatTrack(finding.track)}
    </span>
  );
}
