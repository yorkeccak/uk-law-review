import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/Breadcrumbs";
import { CopyCitationButton } from "@/components/CopyCitationButton";
import { GlossaryText } from "@/components/GlossaryText";
import {
  ConfidenceLadder,
  FinalReviewBadge,
  ImpactBadge,
  KindBadge,
  SeverityBadge,
  TrackTag,
  VerdictBadge,
} from "@/components/ReviewBadge";
import { getFindingContext, loadAuditData } from "@/lib/data";
import {
  describeSeverity,
  formatInstrumentCode,
  formatInstrumentType,
  formatKind,
  formatMethod,
  formatScore,
  getShortHeadline,
  getWhatIsWrong,
  getWhyItMatters,
} from "@/lib/format";

export function generateStaticParams() {
  const data = loadAuditData();
  return data.findings.map((finding) => ({ id: finding.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const ctx = getFindingContext(id);
  if (!ctx) {
    return { title: "Finding not found" };
  }
  const headline = getShortHeadline(ctx.finding);
  return {
    title: `${ctx.finding.provision} - ${headline.slice(0, 70)}`,
    description: ctx.finding.consequence || headline,
  };
}

export default async function FindingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ctx = getFindingContext(id);

  if (!ctx) {
    notFound();
  }

  const { finding, prev, next, related, billSlug } = ctx;
  const headline = getShortHeadline(finding);
  const whatIsWrong = getWhatIsWrong(finding);
  const whyItMatters = getWhyItMatters(finding);
  const severity = describeSeverity(finding);
  const officialUrl = finding.bill_text_url || finding.url;

  const breadcrumbs: BreadcrumbItem[] = [{ label: "Home", href: "/" }];
  if (finding.track === "live-bill") {
    breadcrumbs.push({ label: "Bills in Parliament", href: "/bills" });
    if (finding.bill && billSlug) {
      breadcrumbs.push({ label: finding.bill, href: `/bills/${billSlug}` });
    }
  } else {
    breadcrumbs.push({ label: "Law in force", href: "/law" });
  }
  breadcrumbs.push({ label: finding.provision });

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      {/* 1. Plain-English headline & summary header */}
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-10 sm:py-12">
        <div className="valyu-container">
          <div className="max-w-[860px]">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <SeverityBadge finding={finding} />
              <KindBadge kind={finding.kind} track={finding.track} />
              <TrackTag finding={finding} />
              <FinalReviewBadge status={finding.final_review} />
              <ImpactBadge impact={finding.impact} />
            </div>

            <h1 className="valyu-serif text-[30px] leading-[1.12] tracking-[-0.02em] text-[var(--ink)] sm:text-[40px]">
              {headline}
            </h1>

            <p className="valyu-mono mt-4 text-[13px] text-[var(--muted)]">
              {finding.track === "live-bill" && finding.bill && billSlug ? (
                <>
                  <Link
                    href={`/bills/${billSlug}`}
                    className="text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
                  >
                    {finding.bill}
                  </Link>
                  {" · "}
                </>
              ) : (
                <>
                  {formatInstrumentCode(finding.instrument)}
                  {" · "}
                </>
              )}
              {finding.provision}
            </p>

            {finding.sources && finding.sources.length > 0 && (
              <div className="mt-6 border border-[var(--plum)] bg-[var(--surface-1)] p-4">
                <div className="valyu-mono mb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--plum)]">
                  Check it yourself: official sources
                </div>
                <ul className="space-y-1.5">
                  {finding.sources.map((s) => (
                    <li key={s.url} className="text-[14.5px] leading-[1.5]">
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--plum)] underline decoration-[var(--plum-300)] underline-offset-4 hover:decoration-[var(--plum)]"
                      >
                        {s.label} ↗
                      </a>
                      <span className="valyu-mono ml-2 break-all text-[11.5px] text-[var(--muted)]">
                        {s.url.replace(/^https?:\/\//, "")}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[12.5px] text-[var(--muted)]">
                  The exact wording we rely on is quoted in full under &quot;For lawyers&quot; below.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Plain-English body: What is wrong, Why it matters, How sure we are */}
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-10 sm:py-12">
        <div className="valyu-container">
          <div className="grid max-w-[960px] grid-cols-1 gap-8">
            {/* What is wrong */}
            <div className="border border-[var(--line)] bg-[var(--surface-1)] p-6 sm:p-7">
              <div className="valyu-mono mb-2 text-[11px] uppercase tracking-[0.08em] text-[var(--plum)]">
                What is wrong
              </div>
              <p className="text-[16.5px] leading-[1.65] text-[var(--ink)]">
                <GlossaryText text={whatIsWrong} />
              </p>
              <p className="mt-3 text-[13.5px] text-[var(--plum-muted)]">{severity.explanation}</p>
            </div>

            {/* Why it matters */}
            <div className="border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-7">
              <div className="valyu-mono mb-2 text-[11px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                Why it matters
              </div>
              <p className="text-[16px] leading-[1.65] text-[var(--slate)]">
                <GlossaryText text={whyItMatters} />
              </p>

              {finding.status_note && (
                <div className="mt-5 border-l-2 border-l-[var(--plum)] bg-[var(--surface-1)] px-4 py-3">
                  <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                    Current status
                  </div>
                  <p className="text-[14.5px] leading-[1.58] text-[var(--ink)]">
                    <GlossaryText text={finding.status_note} />
                  </p>
                </div>
              )}
            </div>

            {/* How sure we are */}
            <div className="border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    Verification
                  </div>
                  <h2 className="mt-1 text-[20px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                    How sure we are
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <VerdictBadge verdict={finding.verdict} />
                  <FinalReviewBadge status={finding.final_review} />
                  <span className="valyu-mono border border-[var(--line)] bg-[var(--surface-1)] px-2.5 py-1 text-[11px] text-[var(--slate)]">
                    Score {formatScore(finding.score)}/10
                  </span>
                </div>
              </div>

              <ConfidenceLadder finding={finding} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Clearly separated "For lawyers" section */}
      <section className="border-b border-[var(--line)] bg-[var(--surface-3)] py-10 sm:py-12">
        <div className="valyu-container">
          <div className="max-w-[960px] border border-[var(--ink)] bg-[var(--paper)]">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--line)] bg-[#17141A] px-6 py-5 text-white sm:flex-row sm:items-center">
              <div>
                <div className="valyu-mono text-[11px] uppercase tracking-[0.1em] text-[#C7E04A]">
                  For Lawyers &amp; Drafters
                </div>
                <h2 className="mt-1 text-[20px] font-semibold tracking-[-0.015em] text-white">
                  Primary text, citation, and legal analysis
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <CopyCitationButton finding={finding} />
                {officialUrl && (
                  <a
                    href={officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="valyu-mono inline-flex items-center gap-1.5 border border-[#C7E04A] bg-[#C7E04A] px-3 py-1.5 text-[11.5px] font-medium uppercase tracking-[0.06em] text-[#2C3400] transition-opacity hover:opacity-90"
                  >
                    {finding.track === "live-bill" ? "Official Bill text ↗" : "legislation.gov.uk ↗"}
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-7">
              {/* Provision & metadata table */}
              <dl className="grid grid-cols-1 gap-4 border-b border-[var(--line-soft)] pb-6 sm:grid-cols-2">
                <div>
                  <dt className="valyu-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    Provision
                  </dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[var(--ink)]">
                    {finding.provision}
                  </dd>
                </div>

                <div>
                  <dt className="valyu-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    {finding.track === "live-bill" ? "Parliamentary Bill" : "Instrument"}
                  </dt>
                  <dd className="mt-1 text-[14.5px] text-[var(--slate)]">
                    {finding.track === "live-bill" ? (
                      <>
                        {finding.bill}
                        {finding.bill_stage ? ` (${finding.bill_stage})` : ""}
                      </>
                    ) : (
                      <>
                        {formatInstrumentCode(finding.instrument)} ·{" "}
                        {formatInstrumentType(finding.instrument)}
                      </>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="valyu-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    Detection method &amp; type
                  </dt>
                  <dd className="mt-1 text-[14.5px] text-[var(--slate)]">
                    {formatMethod(finding.method)} · {formatKind(finding.kind)}
                  </dd>
                </div>

                <div>
                  <dt className="valyu-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    Permalink ID &amp; official URL
                  </dt>
                  <dd className="valyu-mono mt-1 break-all text-[12px] text-[var(--muted)]">
                    ID: {finding.id}
                    {officialUrl && (
                      <>
                        {" · "}
                        <a
                          href={officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--plum)] underline"
                        >
                          {officialUrl}
                        </a>
                      </>
                    )}
                  </dd>
                </div>
              </dl>

              {/* Exact quotes */}
              <div className="space-y-4">
                {finding.quote && (
                  <div className="border border-[var(--line)] border-l-[3px] border-l-[var(--plum)] bg-[var(--surface-2)] p-4 sm:p-5">
                    <div className="valyu-mono mb-2 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum-muted)]">
                      Exact quoted wording
                    </div>
                    <p className="valyu-mono whitespace-pre-line text-[12.5px] leading-[1.65] text-[var(--ink)]">
                      {finding.quote}
                    </p>
                  </div>
                )}

                {finding.other && (
                  <div className="border border-[var(--line)] bg-[var(--surface-1)] p-4 sm:p-5">
                    <div className="valyu-mono mb-2 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                      Target / conflicting wording
                    </div>
                    <p className="valyu-mono whitespace-pre-line text-[12.5px] leading-[1.65] text-[var(--body)]">
                      {finding.other}
                    </p>
                  </div>
                )}
              </div>

              {/* Proposed fix if present */}
              {finding.fix && (
                <div className="border border-[var(--plum-100)] bg-[var(--plum-50)] p-4 sm:p-5">
                  <div className="valyu-mono mb-1.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--plum)]">
                    Suggested amendment / fix
                  </div>
                  <p className="text-[14.5px] leading-[1.6] text-[var(--ink)]">{finding.fix}</p>
                </div>
              )}

              {/* Origin */}
              {finding.origin && (
                <div>
                  <div className="valyu-mono mb-1.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    Origin / how the defect entered the statute book
                  </div>
                  <p className="text-[14.5px] leading-[1.62] text-[var(--body)]">
                    <GlossaryText text={finding.origin} />
                  </p>
                </div>
              )}

              {/* Full analysis */}
              {finding.analysis && (
                <div>
                  <div className="valyu-mono mb-1.5 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    Verifier analysis
                  </div>
                  <p className="whitespace-pre-line text-[14.5px] leading-[1.65] text-[var(--body)]">
                    <GlossaryText text={finding.analysis} />
                  </p>
                </div>
              )}

              {/* Editorial flag check */}
              {finding.already_flagged && (
                <div className="border-t border-[var(--line-soft)] pt-4">
                  <div className="valyu-mono mb-1 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    Prior notice / editorial flag check
                  </div>
                  <p className="text-[14px] leading-[1.58] text-[var(--body)]">
                    {finding.already_flagged}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Previous / Next & More like this */}
      <section className="bg-[var(--paper)] py-10 sm:py-12">
        <div className="valyu-container max-w-[960px] space-y-10">
          {/* Previous / Next */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/findings/${prev.id}`}
                className="group border border-[var(--line)] bg-[var(--surface-1)] p-5 transition-colors hover:border-[var(--plum)]"
              >
                <div className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  ← Previous finding
                </div>
                <div className="mt-1.5 text-[15px] font-semibold leading-[1.35] text-[var(--ink)] group-hover:text-[var(--plum)]">
                  {getShortHeadline(prev)}
                </div>
                <div className="valyu-mono mt-1 truncate text-[11.5px] text-[var(--muted)]">
                  {prev.provision}
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                href={`/findings/${next.id}`}
                className="group border border-[var(--line)] bg-[var(--surface-1)] p-5 text-left transition-colors hover:border-[var(--plum)] sm:text-right"
              >
                <div className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  Next finding →
                </div>
                <div className="mt-1.5 text-[15px] font-semibold leading-[1.35] text-[var(--ink)] group-hover:text-[var(--plum)]">
                  {getShortHeadline(next)}
                </div>
                <div className="valyu-mono mt-1 truncate text-[11.5px] text-[var(--muted)]">
                  {next.provision}
                </div>
              </Link>
            )}
          </div>

          {/* More like this */}
          {related.length > 0 && (
            <div className="border-t border-[var(--line)] pt-8">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <div className="valyu-eyebrow mb-1">More Like This</div>
                  <h2 className="valyu-serif text-[26px] text-[var(--ink)]">
                    {finding.track === "live-bill" && finding.bill
                      ? `Other errors in the ${finding.bill}`
                      : `More "${formatKind(finding.kind)}" findings`}
                  </h2>
                </div>
                {finding.track === "live-bill" && billSlug ? (
                  <Link
                    href={`/bills/${billSlug}`}
                    className="valyu-mono text-[12px] text-[var(--plum)] underline"
                  >
                    View all in this Bill →
                  </Link>
                ) : (
                  <Link
                    href={`/law#kind-${finding.kind}`}
                    className="valyu-mono text-[12px] text-[var(--plum)] underline"
                  >
                    View all of this type →
                  </Link>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/findings/${item.id}`}
                    className="group flex flex-col justify-between border border-[var(--line)] bg-[var(--paper)] p-5 transition-colors hover:border-[var(--plum)]"
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <SeverityBadge finding={item} />
                        <span className="valyu-mono text-[11px] text-[var(--muted)]">
                          {formatScore(item.score)}/10
                        </span>
                      </div>
                      <h3 className="text-[15.5px] font-semibold leading-[1.35] text-[var(--ink)] group-hover:text-[var(--plum)]">
                        {getShortHeadline(item)}
                      </h3>
                      <div className="valyu-mono mt-1.5 truncate text-[11.5px] text-[var(--muted)]">
                        {item.provision}
                      </div>
                    </div>
                    <div className="valyu-mono mt-3 text-[11.5px] text-[var(--plum)]">
                      Read finding →
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
