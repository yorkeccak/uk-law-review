import type { Finding } from "./types";

const KIND_LABELS: Record<string, string> = {
  misaimed_reference: "Wrong cross-reference",
  dangling_reference: "Points to deleted rule",
  no_antecedent: "Points to nothing",
  wording_slip: "Copy-paste / wording slip",
  stale_figure: "Outdated figure",
  conflicting_definitions: "Conflicting definitions",
  conflicting_figures: "Conflicting figures",
  strong: "Strong bill defect",
  moderate: "Moderate bill defect",
  slip: "Minor bill slip",
  conflicting_rules: "Conflicting rules",
  circular_definition: "Circular definition",
  duplicate_numbering: "Two provisions with the same number",
  official_text_divergence: "Official website text differs from the Act",
  bilingual_text_divergence: "English and Welsh texts disagree",
  guidance_contradicts_law: "Government guidance contradicts the law",
  missed_statutory_deadline: "Legal deadline missed",
  official_source_error: "Official briefing gets the law wrong",
  amends_revoked_law: "Amends a law already revoked",
  court_corrected_never_fixed: "Court rewrote it, Parliament never fixed it",
  promised_fix_never_made: "Government promised a fix, never made it",
};

const KIND_DESCRIPTIONS: Record<string, string> = {
  misaimed_reference:
    "A rule cites a real section or paragraph number, but points to the wrong one, sending readers to an unrelated rule.",
  dangling_reference:
    "A rule still relies on a section, regulation, or EU framework that was repealed or deleted without updating the pointer.",
  no_antecedent:
    "The wording refers to a person, term, or subsection ('that paragraph', 'the relevant authority') that was never introduced.",
  wording_slip:
    "A copy-paste mistake, swapped word, or missing negative that changes what the sentence literally says.",
  stale_figure:
    "A monetary threshold, rate, or figure left behind after related rules moved on.",
  conflicting_definitions:
    "The same legal term is defined in two incompatible ways within the same scheme.",
  conflicting_figures:
    "Two rules in the same law state different numbers or limits for the same thing.",
  conflicting_rules:
    "Two live provisions give opposite instructions that cannot both be followed literally.",
  circular_definition:
    "A defined term loops back to itself without giving a standalone meaning.",
  duplicate_numbering:
    "Two separate sections or subsections end up carrying the exact same number.",
  official_text_divergence:
    "The revised text shown on legislation.gov.uk does not match the wording Parliament actually enacted.",
  bilingual_text_divergence:
    "Welsh legislation has equal legal weight in English and Welsh, yet the two official versions say different things.",
  guidance_contradicts_law:
    "Official GOV.UK or departmental guidance tells citizens or taxpayers a rule that contradicts the Act itself.",
  missed_statutory_deadline:
    "Parliament set a statutory deadline for a review or duty that passed without the required action.",
  official_source_error:
    "An official Parliamentary briefing or explanatory note states the wrong legal date or effect.",
  amends_revoked_law:
    "An instrument attempts to edit a regulation or section that had already been revoked.",
  court_corrected_never_fixed:
    "Judges had to rewrite broken wording so the law could function, yet Parliament never amended the text on the page.",
  promised_fix_never_made:
    "Departments acknowledged a drafting defect to Parliament's scrutiny committee and promised a fix that has not been made.",
  strong: "A Bill amendment that fails to work literally or breaks an active cross-reference if passed unchanged.",
  moderate: "A Bill drafting defect that creates clear ambiguity or leaves stale wording behind.",
  slip: "A minor textual or numbering error in a live Bill that can be cleaned up before Royal Assent.",
};

const METHOD_LABELS: Record<string, string> = {
  "swarm-read": "Automated statute read",
  "dead-exception-detector": "Dead-exception detector",
  "bill-lint": "Live Bill check",
  "stale-figures": "Stale-figure check",
  "divergent-hunt:welsh": "English vs Welsh text comparison",
  "divergent-hunt:hmrc": "Guidance vs statute check",
  "divergent-hunt:sunsets": "Deadline and sunset check",
  "divergent-hunt:penalties": "Orphaned-offence check",
  "divergent-hunt:devolution": "Devolution twin-text check",
  "valyu-deepresearch": "Valyu DeepResearch",
};

const TRACK_LABELS: Record<string, string> = {
  "law-in-force": "Law in force today",
  "live-bill": "Live Bill in Parliament",
};

const INSTRUMENT_PREFIX_LABELS: Record<string, string> = {
  ukpga: "UK Public General Act",
  uksi: "UK Statutory Instrument",
  asp: "Act of the Scottish Parliament",
  ssi: "Scottish Statutory Instrument",
  nisi: "Northern Ireland Order in Council",
  nia: "Act of the Northern Ireland Assembly",
  apni: "Act of the Northern Ireland Parliament",
  asc: "Act of Senedd Cymru",
  anaw: "Act of the National Assembly for Wales",
  mwa: "Measure of the National Assembly for Wales",
};

export interface SeverityDescription {
  tier: "high" | "moderate" | "notable" | "technical";
  shortLabel: string;
  explanation: string;
}

export interface ConfidenceStep {
  label: string;
  detail: string;
  state: "passed" | "muted" | "note";
}

export function slugifyBill(bill: string): string {
  return bill
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-GB").format(n);
}

export function formatDateLong(isoDate: string): string {
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3 || parts.some((p) => Number.isNaN(p))) {
    return isoDate;
  }
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatScore(score: number): string {
  return Number.isInteger(score) ? `${score}` : score.toFixed(1);
}

export function formatKind(kind: string): string {
  if (KIND_LABELS[kind]) {
    return KIND_LABELS[kind];
  }
  return kind
    .replace(/[_-]+/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());
}

export function describeKind(kind: string): string {
  return (
    KIND_DESCRIPTIONS[kind] ??
    "Verified drafting errors of this type across UK legislation."
  );
}

export function formatMethod(method: string): string {
  if (METHOD_LABELS[method]) {
    return METHOD_LABELS[method];
  }
  return method
    .replace(/[_-]+/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());
}

export function formatTrack(track: string): string {
  return TRACK_LABELS[track] ?? track;
}

export function formatInstrumentCode(instrument: string): string {
  if (!instrument || instrument === "bill") {
    return "Parliamentary Bill";
  }
  const [prefix, year, num] = instrument.split("/");
  if (prefix && year && num) {
    if (prefix === "ukpga") {
      return `${year} c. ${num}`;
    }
    if (prefix === "uksi") {
      return `S.I. ${year}/${num}`;
    }
    if (prefix === "asp") {
      return `${year} asp ${num}`;
    }
    if (prefix === "nisi") {
      return `S.I. ${year}/${num} (N.I.)`;
    }
    return `${prefix.toUpperCase()} ${year}/${num}`;
  }
  return instrument;
}

export function formatInstrumentType(instrument: string): string {
  const prefix = instrument.split("/")[0] ?? "";
  return INSTRUMENT_PREFIX_LABELS[prefix] ?? instrument;
}

export function describeSeverity(
  finding: Pick<Finding, "final_review" | "score" | "impact" | "track">
): SeverityDescription {
  if (finding.final_review === "fixed-or-known") {
    return {
      tier: "technical",
      shortLabel: "Already fixed or known",
      explanation: "Already corrected by amendment, correction slip, or prior note",
    };
  }
  if (finding.score >= 8 || finding.impact === "high") {
    return {
      tier: "high",
      shortLabel: "High consequence",
      explanation:
        finding.track === "live-bill"
          ? "High consequence: breaks a live rule or cross-reference if passed unchanged"
          : "High consequence: affects tax, liberty, statutory safeguards, or active legal powers",
    };
  }
  if (finding.score >= 6 || finding.impact === "medium") {
    return {
      tier: "moderate",
      shortLabel: "Moderate consequence",
      explanation: "Moderate consequence: creates clear legal ambiguity or a non-working rule",
    };
  }
  if (finding.score >= 4) {
    return {
      tier: "notable",
      shortLabel: "Notable drafting error",
      explanation: "Notable error: wrong on the page, though courts would likely read around it",
    };
  }
  return {
    tier: "technical",
    shortLabel: "Technical slip",
    explanation: "Technical slip: clear drafting mistake with narrow day-to-day effect",
  };
}

export function buildConfidenceLadder(finding: Finding): ConfidenceStep[] {
  const step1Detail =
    finding.method === "dead-exception-detector"
      ? "Flagged by reference detector"
      : finding.method === "bill-lint"
        ? "Flagged by Bill linter"
        : finding.method === "stale-figures"
          ? "Flagged by figure check"
          : finding.method === "valyu-deepresearch"
            ? "Investigated with Valyu DeepResearch"
            : finding.method.startsWith("divergent-hunt:")
              ? "Flagged by targeted investigation"
              : "Spotted by reading agent";

  const step2Detail =
    finding.method === "bill-lint"
      ? "Cross-checked against amended Acts"
      : "Survived sceptical second reader";

  const step3Passed = finding.verdict === "CONFIRMED";
  const step3Detail = step3Passed
    ? finding.track === "live-bill"
      ? "Verified on live Parliament print"
      : "Verified on live legislation.gov.uk"
    : "Plausible defect on live official text";

  const steps: ConfidenceStep[] = [
    { label: "1. Detected", detail: step1Detail, state: "passed" },
    { label: "2. Second reader", detail: step2Detail, state: "passed" },
    {
      label: "3. Official text",
      detail: step3Detail,
      state: step3Passed ? "passed" : "note",
    },
  ];

  if (finding.final_review === "survived") {
    steps.push({
      label: "4. Independent review",
      detail: "Passed 2 adversarial reviews",
      state: "passed",
    });
  } else if (finding.final_review === "fixed-or-known") {
    steps.push({
      label: "4. Independent review",
      detail: "Already fixed or publicly known",
      state: "muted",
    });
  } else {
    steps.push({
      label: "4. Independent review",
      detail: "Standard verification only",
      state: "muted",
    });
  }

  return steps;
}

function extractFirstSentence(text: string, maxLen = 200): string {
  const trimmed = text.trim();
  if (!trimmed) {
    return "";
  }
  const match = trimmed.match(
    /^.+?(?<!\b(?:s|ss|para|paras|Sch|cl|art|reg|regs|No|c|v|etc|St|Mr|Ms|Dr|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec))\.(?:\s|$)/
  );
  if (match && match[0].length >= 30 && match[0].length <= maxLen + 40) {
    return match[0].trim();
  }
  if (trimmed.length <= maxLen) {
    return trimmed;
  }
  const cut = trimmed.slice(0, maxLen).replace(/\s+\S*$/, "");
  return `${cut}...`;
}

/**
 * Crisp single-line / card headline in plain English.
 * Prefers `title` (purpose-built headline), then the opening sentence of `headline`,
 * then the opening sentence of `consequence` or `analysis`.
 */
export function getShortHeadline(finding: Finding): string {
  if (finding.title && finding.title.trim().length > 0) {
    return finding.title.trim();
  }
  if (finding.headline && finding.headline.trim().length > 0) {
    return extractFirstSentence(finding.headline, 185);
  }
  const fallback = (finding.consequence || finding.analysis || "").trim();
  if (!fallback) {
    return finding.provision;
  }
  return extractFirstSentence(fallback, 185);
}

/**
 * Full plain-English summary of what is wrong.
 */
export function getDisplayHeadline(finding: Finding): string {
  if (finding.headline && finding.headline.trim().length > 0) {
    return finding.headline.trim();
  }
  if (finding.title && finding.title.trim().length > 0) {
    return finding.title.trim();
  }
  const text = (finding.consequence || finding.analysis || "").trim();
  if (!text) {
    return finding.provision;
  }
  return extractFirstSentence(text, 260);
}

/**
 * Plain-English "What is wrong" body for the finding detail page.
 */
export function getWhatIsWrong(finding: Finding): string {
  if (finding.headline && finding.headline.trim().length > 0) {
    return finding.headline.trim();
  }
  const analysis = (finding.analysis || "").trim();
  if (finding.title && finding.title.trim().length > 0) {
    return analysis ? extractFirstSentence(analysis, 340) : finding.title.trim();
  }
  if (analysis) {
    return extractFirstSentence(analysis, 340);
  }
  return (finding.consequence || finding.provision).trim();
}

export function getWhyItMatters(finding: Finding): string {
  const consequence = (finding.consequence || "").trim();
  if (!consequence) {
    return "Read literally, the statutory wording does not operate as intended.";
  }
  return consequence;
}

/**
 * Concise 1-2 line "why it matters" for story cards, avoiding exact repetition of the headline.
 */
export function getOneLineWhyItMatters(finding: Finding): string {
  const shortHead = getShortHeadline(finding);
  const consequence = (finding.consequence || "").trim();
  if (consequence && consequence !== shortHead && !shortHead.startsWith(consequence.slice(0, 60))) {
    return extractFirstSentence(consequence, 185);
  }
  if (finding.fix && finding.fix.trim().length > 0) {
    return `Fix: ${extractFirstSentence(finding.fix, 175)}`;
  }
  if (finding.origin && finding.origin.trim().length > 0) {
    return `Origin: ${extractFirstSentence(finding.origin, 175)}`;
  }
  return consequence
    ? extractFirstSentence(consequence, 185)
    : "Read literally, the statutory wording does not operate as intended.";
}

export function formatImpactLabel(impact?: string): string | null {
  if (!impact) {
    return null;
  }
  const map: Record<string, string> = {
    high: "High impact",
    medium: "Medium impact",
    low: "Low impact",
    none: "No practical impact",
  };
  return map[impact.toLowerCase()] ?? impact;
}

export function buildCitationText(finding: Finding): string {
  const parts = [finding.provision];
  if (finding.instrument && finding.instrument !== "bill") {
    parts.push(`(${formatInstrumentCode(finding.instrument)})`);
  }
  const officialUrl = finding.bill_text_url || finding.url;
  if (officialUrl) {
    parts.push(officialUrl);
  }
  parts.push(`[AI Review of UK Law ID: ${finding.id}]`);
  return parts.join(" ");
}

function escapeCsvCell(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function findingsToCsv(findings: Finding[]): string {
  const columns: (keyof Finding)[] = [
    "id",
    "track",
    "verdict",
    "final_review",
    "impact",
    "score",
    "kind",
    "method",
    "bill",
    "bill_stage",
    "instrument",
    "provision",
    "title",
    "headline",
    "consequence",
    "fix",
    "status_note",
    "origin",
    "quote",
    "other",
    "analysis",
    "already_flagged",
    "url",
    "bill_text_url",
  ];
  const header = columns.join(",");
  const rows = findings.map((item) =>
    columns.map((col) => escapeCsvCell(item[col])).join(",")
  );
  return [header, ...rows].join("\r\n");
}

export function formatCompactNumber(n: number): string {
  if (n >= 1_000_000) {
    return `${(n / 1_000_000).toFixed(2)}M`;
  }
  if (n >= 10_000) {
    return `${(n / 1_000).toFixed(1)}k`;
  }
  return formatNumber(n);
}
