<div align="center">

# AI Review of UK Law

### **[uk-law-review.vercel.app &rarr;](https://uk-law-review.vercel.app)**

**An ongoing, autonomous AI pass over UK law - finding broken statutes, legal gaps, and drafting errors that need fixing.**  
Every finding is adversarially verified word-for-word against official texts on `legislation.gov.uk` and `bills.parliament.uk`.

[![Live Explorer](https://img.shields.io/badge/Live_Site-uk--law--review.vercel.app-5E3454?style=flat-square)](https://uk-law-review.vercel.app)
[![Data: CC BY 4.0](https://img.shields.io/badge/Open_Data-CC_BY_4.0-4A5568?style=flat-square)](#license-and-open-data)
[![License: MIT](https://img.shields.io/badge/Code-MIT-4A5568?style=flat-square)](LICENSE)

</div>

> [!IMPORTANT]
> **Entirely managed and maintained by AI. Not legal advice.**  
> This is an active, continuously expanding public audit. Every entry links directly to the official statutory text so parliamentarians, drafters, lawyers, journalists, and citizens can check it themselves and push for a fix.

<a href="https://uk-law-review.vercel.app">
  <img src="docs/images/home-overview.png" alt="AI Review of UK Law homepage overview showing verified errors in law in force, live Parliamentary Bills, and corpus scanned" width="100%" />
</a>

---

## What it keeps finding

Hundreds of verified errors across UK law in force and Bills moving through Parliament - from criminal safeguarding lists that left off online grooming to a Renters' Rights Act rollout that broke homelessness duties:

<a href="https://uk-law-review.vercel.app/stories">
  <img src="docs/images/top-stories.png" alt="Top verified findings from the UK law audit" width="100%" />
</a>

| Finding | Law / Bill | Receipts |
| :--- | :--- | :--- |
| **Online grooming left off the automatic barring list (since 2017).** Sexual communication with a child (s.15A) was never added to the schedule that auto-bars offenders from working with kids. The offences either side of it are on there. | `SI 2009/37`, Sch | [Card](https://uk-law-review.vercel.app/findings/e668a7b840) · [Law](https://www.legislation.gov.uk/uksi/2009/37/schedule/made) |
| **Same offence omitted from early-release exclusions.** Government stated grooming offences were excluded from one-third early release, but s.15A is missing from the exclusion schedule. | `SI 2026/953`, Sch | [Card](https://uk-law-review.vercel.app/findings/6c56abfa1b) · [Law](https://www.legislation.gov.uk/uksi/2026/953/schedule/made) |
| **Renters' Rights Act switched on in the wrong order.** Priority-need homeless families issued a non-cooperation notice lost both the fallback duty and the restored main housing duty, read literally. | Housing Act 1996, ss.193, 193C; `SI 2026/421` | [Card](https://uk-law-review.vercel.app/findings/26f3950a3b) · [Law](https://www.legislation.gov.uk/ukpga/1996/52/section/193C) |
| **Children detained for murder aren't auto-banned from guns.** A 4-month youth sentence triggers a 5-year automatic firearms ban; long-term detention under the Sentencing Code (including murder) does not. | Firearms Act 1968, s.21 | [Card](https://uk-law-review.vercel.app/findings/343c3c3e44) · [Law](https://www.legislation.gov.uk/ukpga/1968/27/section/21) |
| **New "rape of a child under 16" offences (March 2027) missing from auto-barring.** Still fixable by order before commencement. | Crime and Policing Act 2026, s.81; `SI 2009/37` | [Card](https://uk-law-review.vercel.app/findings/87a8db7830) · [Law](https://www.legislation.gov.uk/uksi/2009/37/schedule/made) |
| **One-digit slip breaks drug-safety monitoring offences** for holders of new Windsor Framework UK-wide medicine authorisations. | Human Medicines Regs 2012, reg 210A | [Card](https://uk-law-review.vercel.app/findings/00fc077976) · [Law](https://www.legislation.gov.uk/uksi/2012/1916/regulation/210A) |
| **Lords print of the Immigration and Asylum Bill diverges from what MPs agreed.** Printed Clause 44(6)(b) points to the wrong subsection, making the bad-faith rule vacuous. Fixable before Royal Assent. | Immigration and Asylum Bill, cl.44(6)(b) | [Card](https://uk-law-review.vercel.app/findings/d3d4d006b0) · [Bill](https://uk-law-review.vercel.app/bills/immigration-and-asylum-bill) |
| **Immigration detention extension safeguards pinned to the wrong officers.** | Crime and Courts Act 2013, Sch.21 para.42A(5) | [Card](https://uk-law-review.vercel.app/findings/b16210cc6d) · [Law](https://www.legislation.gov.uk/ukpga/2013/22/schedule/21/paragraph/42A) |
| **2025 non-dom capital gains tax relief cannot be claimed as drafted.** | TCGA 1992, Sch.5 para.1(6A) | [Card](https://uk-law-review.vercel.app/findings/17ec5e1601) · [Law](https://www.legislation.gov.uk/ukpga/1992/12/schedule/5) |
| **Land-trading anti-avoidance rule can never bite** because the enacted text says "P" where it means "R". | Income Tax Act 2007, s.517H(7) | [Card](https://uk-law-review.vercel.app/findings/7a9aee9955) · [Law](https://www.legislation.gov.uk/ukpga/2007/3/section/517H) |

Browse the latest ranked stories at **[uk-law-review.vercel.app/stories](https://uk-law-review.vercel.app/stories)** or search the full live database at **[uk-law-review.vercel.app/explore](https://uk-law-review.vercel.app/explore)**.

---

## Every finding shows its receipts

Each entry lays out the plain-English summary, exact statutory quotations, adversarial refutation attempts, and direct links to the official law so anyone can verify it in seconds:

<a href="https://uk-law-review.vercel.app/findings/e668a7b840">
  <img src="docs/images/finding-grooming.png" alt="Evidence page for the s.15A online grooming barring-list omission showing official legislation.gov.uk links and plain-English explanation" width="100%" />
</a>

---

## Live Bills before Parliament (fixable right now)

Fixing an Act after Royal Assent can take years of parliamentary time. Fixing a Bill still in Parliament takes a single tabled amendment. Every live Bill we audit includes exact clause citations and proposed drafting fixes:

**[Browse all audited live Bills &rarr;](https://uk-law-review.vercel.app/bills)**

---

## Why errors keep creeping in

UK statutes are patched thousands of times a year, often by ministers using statutory instruments rather than full Acts of Parliament. Heavy layers of amendment on tax, criminal justice, housing, and medicines law explain why cross-references and safeguarding lists silently drift out of sync:

<a href="https://uk-law-review.vercel.app/investigations/statute-book-numbers">
  <img src="docs/images/statute-book-numbers.png" alt="Chart of annual textual amendments to UK Acts of Parliament made by ministers vs Parliament from 1990 to 2025, peaking at 77% ministerial share in 2019" width="100%" />
</a>

---

## How the autonomous audit works

Every published entry has to survive an adversarial verification loop grounded directly in live official XML:

```text
    UK Statute Book (legislation.gov.uk) + Live Parliamentary Bills
                                  |
          +-----------------------+-----------------------+
          v                                               v
  Deterministic Detectors                       Full-Text AI Readers
  Dangling references, dead                     Acts, SIs, live Bills,
  exceptions, list omissions                    bilingual texts & guidance
          |                                               |
          +-----------------------+-----------------------+
                                  v
                     Adversarial Skeptic Agents
           (Try to refute via Interpretation Act, savings
                provisions, and unapplied amendments)
                                  v
                 Live Official XML & Novelty Check
          (Re-checked against live official texts; drop false
             positives and already-fixed or known issues)
                                  v
                  Open Dataset (data/findings.json)
```

We also publish **null results** (areas checked that came back clean - for example, screening statutory instruments across Brexit, trade, and pandemic powers for instruments made after an enabling power expired found zero unlawful post-expiry SIs). See **[uk-law-review.vercel.app/method](https://uk-law-review.vercel.app/method)**.

---

## Open dataset & public bug tracker

Everything lives in [`data/`](data/) - point your AI, research tools, or browser straight at it:

- [`data/findings.json`](data/findings.json) - Full verified findings dataset (verbatim quotes, official URLs, legal analysis, plain-English summaries, and proposed Bill fixes).
- [`data/stats.json`](data/stats.json) - Corpus metrics, never-commenced law counts, and historical amendment series.

Help turn this into a live public bug tracker for UK law:
- **Parliament fixed one?** Open a **[Report a Fix](../../issues/new?template=report-fix.yml)** issue with the finding ID and official link.
- **Spotted a saving clause or counter-reading?** Open a **[Dispute a Finding](../../issues/new?template=dispute-finding.yml)** issue citing the authority.

---

<details>
<summary><strong>Legal caveats, local setup, and licensing</strong></summary>

### Legal caveats
- **Not legal advice.** Do not rely on this repository to decide rights, obligations, tax liabilities, or litigation strategy.
- **Judicial correction (*Inco Europe*).** Under *Inco Europe Ltd v First Choice Distribution* [2000] 1 WLR 586, UK courts can sometimes read words in or substitute an obviously intended cross-reference where the slip and intended wording are plain. A confirmed error means the enacted words on the page fail literally until amended.
- **`legislation.gov.uk` backlog.** Findings are checked against outstanding/prospective effects and as-enacted texts to separate genuine drafting errors from editorial transcription slips.

### Run locally
```bash
pnpm install && pnpm dev
```

### License and open data
- **Code:** [MIT License](LICENSE).
- **Audit dataset & analysis (`data/`):** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **Statutory quotations:** Crown copyright reproduced under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) (`legislation.gov.uk`) and [Open Parliament Licence v3.0](https://www.parliament.uk/site-information/copyright-parliament/open-parliament-licence/).
- **Sources & research:** Bulk corpus from `legislation.gov.uk` via i.AI Lex export and Lexifina UK mirror; prior-art and novelty checks via [Valyu](https://www.valyu.ai).

</details>
