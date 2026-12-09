export type FindingTrack = "law-in-force" | "live-bill" | (string & {});

export type FinalReviewStatus = "survived" | "fixed-or-known" | (string & {});

export type ImpactLevel = "high" | "medium" | "low" | "none" | (string & {});

export interface Finding {
  id: string;
  track: FindingTrack;
  method: string;
  provision: string;
  url: string;
  instrument: string;
  kind: string;
  verdict: string;
  score: number;
  quote: string;
  other?: string;
  origin?: string;
  consequence: string;
  analysis: string;
  already_flagged?: string;
  bill?: string;
  bill_stage?: string;
  bill_text_url?: string;
  fix?: string;
  title?: string;
  headline?: string;
  story_rank?: number;
  sources?: { label: string; url: string }[];
  bill_page_url?: string;
  final_review?: FinalReviewStatus;
  status_note?: string;
  impact?: ImpactLevel;
}

export interface MinistersVsParliamentPoint {
  year: number;
  by_acts: number;
  by_sis: number;
  si_share: number;
}

export interface MostAmendedInstrument {
  id: string;
  title: string;
  textual_amendments: number;
}

export interface PromisedNeverCommencedItem {
  provision: string;
  url: string;
  note: string;
}

export interface AuditStats {
  generated: string;
  corpus: {
    instruments: number;
    provisions_scanned: number;
    source: string;
  };
  swarm: {
    statutes_read: number;
    chunks: number;
    reader_agents: number;
    skeptic_survivors: number;
    confirmed: number;
  };
  detectors: {
    raw_flags: number;
    dangling_reference_flags: number;
    exception_shaped: number;
    exception_checked: number;
    exception_confirmed: number;
  };
  bills: {
    bills_linted: number;
    instructions_checked: number;
    confirmed_errors: number;
    strong: number;
  };
  never_commenced: {
    provisions_prospective_total: number;
    acts_with_prospective: number;
    provisions_in_acts_10y_plus: number;
    acts_10y_plus: number;
    examples: [string, number][];
    caveat: string;
    promised_but_never?: PromisedNeverCommencedItem[];
  };
  nulls: string[];
  final_review?: {
    reviewed: number;
    survived: number;
    fixed_or_known: number;
    method: string;
  };
  analytics?: {
    ministers_vs_parliament?: {
      description: string;
      headline: string;
      series: MinistersVsParliamentPoint[];
    };
    most_amended_instruments?: MostAmendedInstrument[];
  };
}

export interface BillGroup {
  slug: string;
  bill: string;
  stage: string;
  textUrl: string;
  findings: Finding[];
  strongCount: number;
  moderateCount: number;
  slipCount: number;
  confirmedCount: number;
  survivedCount: number;
  fixedOrKnownCount: number;
  maxScore: number;
}

export interface LawKindGroup {
  kind: string;
  label: string;
  description: string;
  findings: Finding[];
  confirmedCount: number;
  plausibleCount: number;
  maxScore: number;
}

export type InvestigationSlug =
  | "court-rewrote-it"
  | "promised-fixes"
  | "english-and-welsh"
  | "guidance-vs-law"
  | "deadlines-and-briefings"
  | "never-commenced"
  | "statute-book-numbers";

export interface InvestigationSection {
  slug: InvestigationSlug;
  eyebrow: string;
  title: string;
  summary: string;
  statLabel: string;
  findings: Finding[];
}

export interface DerivedAuditData {
  stats: AuditStats;
  findings: Finding[];
  summary: {
    totalFindings: number;
    lawInForceTotal: number;
    lawInForceConfirmed: number;
    lawInForcePlausible: number;
    liveBillTotal: number;
    liveBillConfirmed: number;
    liveBillStrong: number;
    liveBillModerate: number;
    liveBillSlip: number;
    distinctLawInstruments: number;
    distinctBills: number;
    survivedCount: number;
    fixedOrKnownCount: number;
    maxScore: number;
  };
  leadStory: Finding | null;
  workedExample: Finding | null;
  topStories: Finding[];
  topFindings: Finding[];
  billGroups: BillGroup[];
  lawKindGroups: LawKindGroup[];
}
