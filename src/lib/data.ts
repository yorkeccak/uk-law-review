import fs from "node:fs";
import path from "node:path";
import {
  describeKind,
  formatKind,
  formatNumber,
  slugifyBill,
} from "./format";
import type {
  AuditStats,
  BillGroup,
  DerivedAuditData,
  Finding,
  InvestigationSection,
  InvestigationSlug,
  LawKindGroup,
} from "./types";

function readJsonFile<T>(filename: string): T {
  const filePath = path.join(process.cwd(), "data", filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

export function compareFindingsPriority(a: Finding, b: Finding): number {
  const aFixed = a.final_review === "fixed-or-known" ? 1 : 0;
  const bFixed = b.final_review === "fixed-or-known" ? 1 : 0;
  if (aFixed !== bFixed) {
    return aFixed - bFixed;
  }
  if (b.score !== a.score) {
    return b.score - a.score;
  }
  const aSurvived = a.final_review === "survived" ? 0 : 1;
  const bSurvived = b.final_review === "survived" ? 0 : 1;
  if (aSurvived !== bSurvived) {
    return aSurvived - bSurvived;
  }
  const aConfirmed = a.verdict === "CONFIRMED" ? 0 : 1;
  const bConfirmed = b.verdict === "CONFIRMED" ? 0 : 1;
  if (aConfirmed !== bConfirmed) {
    return aConfirmed - bConfirmed;
  }
  return a.provision.localeCompare(b.provision);
}

export function loadAuditData(): DerivedAuditData {
  const stats = readJsonFile<AuditStats>("stats.json");
  const rawFindings = readJsonFile<Finding[]>("findings.json");
  const findings = [...rawFindings].sort(compareFindingsPriority);

  const lawInForce = findings.filter((f) => f.track === "law-in-force");
  const liveBills = findings.filter((f) => f.track === "live-bill");

  const lawInForceConfirmed = lawInForce.filter((f) => f.verdict === "CONFIRMED").length;
  const lawInForcePlausible = lawInForce.filter((f) => f.verdict === "PLAUSIBLE").length;
  const liveBillConfirmed = liveBills.filter((f) => f.verdict === "CONFIRMED").length;
  const liveBillStrong = liveBills.filter((f) => f.kind === "strong").length;
  const liveBillModerate = liveBills.filter((f) => f.kind === "moderate").length;
  const liveBillSlip = liveBills.filter((f) => f.kind === "slip").length;

  const distinctLawInstruments = new Set(
    lawInForce.map((f) => f.instrument).filter((inst) => Boolean(inst && inst !== "bill"))
  ).size;

  const billMap = new Map<string, Finding[]>();
  for (const finding of liveBills) {
    const key = finding.bill || "Unnamed Bill";
    const list = billMap.get(key) ?? [];
    list.push(finding);
    billMap.set(key, list);
  }

  const billGroups: BillGroup[] = Array.from(billMap.entries())
    .map(([bill, items]) => {
      const sortedItems = [...items].sort(compareFindingsPriority);
      const first = sortedItems[0];
      return {
        slug: slugifyBill(bill),
        bill,
        stage: first?.bill_stage ?? "",
        textUrl: first?.bill_text_url || first?.url || "",
        findings: sortedItems,
        strongCount: sortedItems.filter((f) => f.kind === "strong").length,
        moderateCount: sortedItems.filter((f) => f.kind === "moderate").length,
        slipCount: sortedItems.filter((f) => f.kind === "slip").length,
        confirmedCount: sortedItems.filter((f) => f.verdict === "CONFIRMED").length,
        survivedCount: sortedItems.filter((f) => f.final_review === "survived").length,
        fixedOrKnownCount: sortedItems.filter((f) => f.final_review === "fixed-or-known").length,
        maxScore: sortedItems.reduce((max, f) => Math.max(max, f.score), 0),
      };
    })
    .sort((a, b) => {
      if (b.maxScore !== a.maxScore) {
        return b.maxScore - a.maxScore;
      }
      if (b.strongCount !== a.strongCount) {
        return b.strongCount - a.strongCount;
      }
      return b.findings.length - a.findings.length;
    });

  // Group law-in-force findings by kind
  const kindMap = new Map<string, Finding[]>();
  for (const finding of lawInForce) {
    const list = kindMap.get(finding.kind) ?? [];
    list.push(finding);
    kindMap.set(finding.kind, list);
  }

  const lawKindGroups: LawKindGroup[] = Array.from(kindMap.entries())
    .map(([kind, items]) => {
      const sorted = [...items].sort(compareFindingsPriority);
      return {
        kind,
        label: formatKind(kind),
        description: describeKind(kind),
        findings: sorted,
        confirmedCount: sorted.filter((f) => f.verdict === "CONFIRMED").length,
        plausibleCount: sorted.filter((f) => f.verdict === "PLAUSIBLE").length,
        maxScore: sorted.reduce((max, f) => Math.max(max, f.score), 0),
      };
    })
    .sort((a, b) => {
      if (b.findings.length !== a.findings.length) {
        return b.findings.length - a.findings.length;
      }
      return b.maxScore - a.maxScore;
    });

  // Eligible featured candidates exclude items already fixed or publicly known
  const activeFindings = findings
    .filter((f) => f.final_review !== "fixed-or-known" && f.verdict === "CONFIRMED")
    .sort(compareFindingsPriority);

  const leadStory =
    findings.find((f) => f.story_rank === 1) ?? activeFindings[0] ?? findings[0] ?? null;

  // Real worked example for the "Law in 60 seconds" visual diagram
  const workedExample =
    findings.find((f) => f.id === "17ec5e1601") ??
    activeFindings.find(
      (f) => f.track === "law-in-force" && f.kind === "misaimed_reference" && Boolean(f.other)
    ) ??
    activeFindings.find((f) => f.track === "law-in-force") ??
    null;

  // Top 15 stories by score (active confirmed findings, highest score first)
  // Editorially ranked stories first (story_rank), then the rest by score
  const rankedStories = findings
    .filter((f) => typeof f.story_rank === "number")
    .sort((a, b) => (a.story_rank ?? 0) - (b.story_rank ?? 0));
  const topStories = [
    ...rankedStories,
    ...activeFindings.filter((f) => typeof f.story_rank !== "number"),
  ].slice(0, 15);

  const nonLeadActive = activeFindings.filter((f) => f.id !== leadStory?.id);
  const topLawInForce = nonLeadActive.filter((f) => f.track === "law-in-force").slice(0, 8);
  const topLiveBills = nonLeadActive.filter((f) => f.track === "live-bill").slice(0, 4);

  const topFindings = [...topLawInForce, ...topLiveBills].sort(compareFindingsPriority);

  const survivedCount = findings.filter((f) => f.final_review === "survived").length;
  const fixedOrKnownCount = findings.filter((f) => f.final_review === "fixed-or-known").length;
  const maxScore = findings.reduce((max, f) => Math.max(max, f.score), 0);

  return {
    stats,
    findings,
    summary: {
      totalFindings: findings.length,
      lawInForceTotal: lawInForce.length,
      lawInForceConfirmed,
      lawInForcePlausible,
      liveBillTotal: liveBills.length,
      liveBillConfirmed,
      liveBillStrong,
      liveBillModerate,
      liveBillSlip,
      distinctLawInstruments,
      distinctBills: billGroups.length,
      survivedCount,
      fixedOrKnownCount,
      maxScore,
    },
    leadStory,
    workedExample,
    topStories,
    topFindings,
    billGroups,
    lawKindGroups,
  };
}

export function getFindingContext(id: string): {
  finding: Finding;
  prev: Finding | null;
  next: Finding | null;
  related: Finding[];
  billSlug: string | null;
  data: DerivedAuditData;
} | null {
  const data = loadAuditData();
  const idx = data.findings.findIndex((f) => f.id === id);
  if (idx === -1) {
    return null;
  }
  const finding = data.findings[idx];
  const prev = idx > 0 ? data.findings[idx - 1] : null;
  const next = idx < data.findings.length - 1 ? data.findings[idx + 1] : null;

  const billSlug = finding.bill ? slugifyBill(finding.bill) : null;

  // Related: prefer same Bill (for live-bill) or same kind (for law-in-force)
  const related = data.findings
    .filter((f) => {
      if (f.id === finding.id) {
        return false;
      }
      if (finding.track === "live-bill" && finding.bill) {
        return f.bill === finding.bill;
      }
      return f.kind === finding.kind && f.track === finding.track;
    })
    .slice(0, 4);

  return { finding, prev, next, related, billSlug, data };
}

export function getInvestigationSections(data: DerivedAuditData): InvestigationSection[] {
  const byKinds = (kinds: string[]) =>
    data.findings.filter((f) => kinds.includes(f.kind)).sort(compareFindingsPriority);

  const courtFindings = byKinds(["court_corrected_never_fixed"]);
  const promisedFindings = byKinds(["promised_fix_never_made"]);
  const welshFindings = byKinds(["bilingual_text_divergence"]);
  const guidanceFindings = byKinds(["guidance_contradicts_law"]);
  const deadlineBriefingFindings = byKinds([
    "missed_statutory_deadline",
    "official_source_error",
    "official_text_divergence",
  ]);

  const series = data.stats.analytics?.ministers_vs_parliament?.series ?? [];
  const peakPoint = series.reduce(
    (best, pt) => (pt.si_share > best.si_share ? pt : best),
    series[0] ?? { year: 2019, by_acts: 0, by_sis: 0, si_share: 0 }
  );

  const sections: InvestigationSection[] = [
    {
      slug: "court-rewrote-it",
      eyebrow: "Investigation 01",
      title: "Court rewrote it, Parliament never fixed it",
      summary:
        "Sometimes a drafting error is so glaring that a court has to read different words into the Act to make it work. Even years after judges flag the mistake, Parliament rarely amends the text on the page, leaving anyone reading legislation.gov.uk with wording that no longer reflects the law.",
      statLabel: `${courtFindings.length} verified findings`,
      findings: courtFindings,
    },
    {
      slug: "promised-fixes",
      eyebrow: "Investigation 02",
      title: "Government promised a fix, never made it",
      summary:
        "Parliament's Joint Committee on Statutory Instruments regularly catches defective regulations and asks departments to fix them. In these cases departments acknowledged the mistake and promised amending regulations, yet the broken wording remains in force on the statute book.",
      statLabel: `${promisedFindings.length} verified findings`,
      findings: promisedFindings,
    },
    {
      slug: "english-and-welsh",
      eyebrow: "Investigation 03",
      title: "English and Welsh texts disagree",
      summary:
        "Acts of the Senedd are enacted in both English and Welsh, and both language versions carry equal legal authority. Comparing parallel versions uncovered places where the Welsh text points to a different section, narrows a legal saving, or appears blank on legislation.gov.uk.",
      statLabel: `${welshFindings.length} verified findings`,
      findings: welshFindings,
    },
    {
      slug: "guidance-vs-law",
      eyebrow: "Investigation 04",
      title: "Guidance contradicts the law",
      summary:
        "Most people and advisers never read raw Acts of Parliament - they rely on GOV.UK, HMRC manuals, and DWP guides. Comparing official departmental guidance against the underlying statutes turned up examples where the public guidance states the legal rule wrongly.",
      statLabel: `${guidanceFindings.length} verified findings`,
      findings: guidanceFindings,
    },
    {
      slug: "deadlines-and-briefings",
      eyebrow: "Investigation 05",
      title: "Deadlines, official briefings, and website text",
      summary:
        "Beyond broken clauses inside Acts, errors appear in statutory deadlines that pass uncommenced, official parliamentary briefings that get key expiry dates wrong, and revised text on legislation.gov.uk that differs from what Parliament enacted.",
      statLabel: `${deadlineBriefingFindings.length} verified findings`,
      findings: deadlineBriefingFindings,
    },
    {
      slug: "never-commenced",
      eyebrow: "Investigation 06",
      title: "Never-commenced law",
      summary:
        "Passing an Act of Parliament does not always switch it on. Ministers often hold back commencement orders indefinitely, leaving thousands of enacted provisions marked Prospective for decades - including flagship duties that governments explicitly promised to bring into force.",
      statLabel: `${formatNumber(data.stats.never_commenced.provisions_prospective_total)} prospective provisions`,
      findings: [],
    },
    {
      slug: "statute-book-numbers",
      eyebrow: "Investigation 07",
      title: "The statute book in numbers",
      summary:
        "UK statutes are rewritten thousands of times each year, increasingly by ministers using statutory instruments rather than full Acts of Parliament. Heavy layers of amendment on tax, finance, and student-support law explain why cross-references break so often.",
      statLabel: `${Math.round(peakPoint.si_share * 100)}% peak ministerial share (${peakPoint.year})`,
      findings: [],
    },
  ];

  // Only novel findings are published: drop sections built on already-known issues
  return sections
    .filter((sec) => sec.slug !== "court-rewrote-it" && sec.slug !== "promised-fixes")
    .map((sec, idx) => ({ ...sec, eyebrow: `Investigation ${String(idx + 1).padStart(2, "0")}` }));
}

export function getInvestigationBySlug(
  slug: string,
  data?: DerivedAuditData
): InvestigationSection | null {
  const resolved = data ?? loadAuditData();
  const sections = getInvestigationSections(resolved);
  return sections.find((s) => s.slug === (slug as InvestigationSlug)) ?? null;
}
