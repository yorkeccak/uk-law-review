export interface GlossaryEntry {
  term: string;
  title: string;
  definition: string;
  aliases: string[];
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: "purposive construction",
    title: "Purposive construction",
    definition:
      "When a judge interprets a badly drafted rule according to what Parliament clearly meant to achieve, rather than sticking to an absurd literal reading.",
    aliases: [
      "purposive construction",
      "purposive reading",
      "rectifying construction",
      "read it purposively",
    ],
  },
  {
    term: "Inco Europe",
    title: "Inco Europe (rectifying construction)",
    definition:
      "The leading UK court case (2000) allowing judges to correct an obvious drafting slip when three things are plain: the intended purpose, that an error happened, and what Parliament meant to write.",
    aliases: ["Inco Europe"],
  },
  {
    term: "statutory instrument",
    title: "Statutory instrument (SI)",
    definition:
      "Secondary law made by government ministers using powers granted by an earlier Act of Parliament. SIs receive far less parliamentary debate than full Acts.",
    aliases: ["statutory instruments", "statutory instrument", "SIs", "SI"],
  },
  {
    term: "Lords print",
    title: "Lords print (HL Bill)",
    definition:
      "The official printed version of a Bill as it enters or moves through the House of Lords. Each time a Bill is amended at major stages, Parliament publishes a new numbered print (such as HL Bill 65).",
    aliases: ["Lords print", "HL Bill 65", "HL Bill 69", "HL Bill 47", "HL Bill 52", "HL Bill"],
  },
  {
    term: "marshalled list",
    title: "Marshalled list",
    definition:
      "The official agenda paper listing all proposed amendments to a Bill in clause order before MPs or peers debate and vote on them.",
    aliases: ["marshalled list", "marshalled lists"],
  },
  {
    term: "commencement",
    title: "Commencement / in force",
    definition:
      "Passing an Act does not always switch it on. A provision only becomes active law once it is 'commenced' (brought into force), often by a later ministerial order.",
    aliases: ["commencement", "commenced", "uncommenced", "Prospective"],
  },
  {
    term: "subsection",
    title: "Subsection",
    definition:
      "A numbered part inside a section of an Act, written in brackets like (1), (2), or (6A). A wrong number can send readers to the wrong rule.",
    aliases: ["subsections", "subsection"],
  },
  {
    term: "Schedule",
    title: "Schedule",
    definition:
      "An appendix at the back of an Act or Bill that holds detailed rules, tables, or long lists of edits to older laws.",
    aliases: ["Schedules", "Schedule"],
  },
  {
    term: "Bill",
    title: "Bill",
    definition:
      "A proposed law currently going through the House of Commons and House of Lords. Until it receives Royal Assent, Parliament can still fix errors with an amendment.",
    aliases: ["Bills", "Bill"],
  },
  {
    term: "Act",
    title: "Act of Parliament",
    definition:
      "Primary law approved by both Houses of Parliament and given Royal Assent. Once passed, fixing even a small wording slip normally requires another Act or specific statutory power.",
    aliases: ["Acts of Parliament", "Act of Parliament", "Acts", "Act"],
  },
];

const ALIAS_MAP = new Map<string, GlossaryEntry>();
for (const entry of GLOSSARY_ENTRIES) {
  for (const alias of entry.aliases) {
    ALIAS_MAP.set(alias.toLowerCase(), entry);
  }
}

export function lookupGlossaryTerm(raw: string): GlossaryEntry | undefined {
  return ALIAS_MAP.get(raw.toLowerCase());
}

const SORTED_ALIASES = Array.from(ALIAS_MAP.keys()).sort((a, b) => b.length - a.length);

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export const GLOSSARY_PATTERN = new RegExp(
  `\\b(${SORTED_ALIASES.map(escapeRegex).join("|")})\\b`,
  "gi"
);
