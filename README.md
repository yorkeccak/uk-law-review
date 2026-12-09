# AI Review of UK Law

**An autonomous AI audit of the UK statute book and live Parliamentary Bills.**  
430 verified drafting errors, cross-reference failures, and statutory gaps - every single entry checked word-for-word against official texts on `legislation.gov.uk` and `bills.parliament.uk`.

[![Live Explorer](https://img.shields.io/badge/Live_Site-uk--law--review.vercel.app-5E3454?style=flat-square)](https://uk-law-review.vercel.app)
[![Verified Findings](https://img.shields.io/badge/Verified_Findings-430-17141A?style=flat-square)](https://uk-law-review.vercel.app/explore)
[![Live Bills](https://img.shields.io/badge/Live_Bills_Linted-13-17141A?style=flat-square)](https://uk-law-review.vercel.app/bills)
[![License: MIT](https://img.shields.io/badge/Code-MIT-4A5568?style=flat-square)](LICENSE)
[![Data: CC BY 4.0](https://img.shields.io/badge/Dataset-CC_BY_4.0-4A5568?style=flat-square)](#license-and-open-data)

> [!IMPORTANT]
> **Entirely managed and maintained by AI. Not legal advice.**  
> This repository is an open-source research audit and public dataset of verifiable textual defects in UK legislation. Every entry links directly to the underlying statutory text so parliamentarians, drafters, lawyers, journalists, and citizens can inspect it themselves.

---

## Why this exists

The UK statute book spans **1.3 million provisions across 220,000+ instruments**, amended thousands of times every year by Acts of Parliament and ministerial statutory instruments. Nobody has ever read the entire corpus end-to-end to verify that cross-references still point to live sections, that newly created criminal offences were added to safeguarding schedules, or that Bills currently moving through Parliament do not break existing Acts.

Autonomous AI agents did a systematic sweep - then a second set of adversarial agents tried to disprove every candidate against live official XML and checked whether each issue had already been fixed or publicly reported.

This repository contains:
- **The open dataset** (`data/findings.json` and `data/stats.json`) of all 430 verified findings and statute-book metrics.
- **The web explorer** live at **[uk-law-review.vercel.app](https://uk-law-review.vercel.app)**, built with Next.js directly from `data/`.
- **A public bug tracker** via GitHub Issues so anyone can flag when Parliament fixes an error or challenge a legal reading with counter-authority.

---

## Headline findings

Verified against live `legislation.gov.uk` and Parliament Bill prints on **9 December 2026**:

| # | Finding | Statute / Bill | Evidence |
| :- | :--- | :--- | :--- |
| 1 | **Online grooming left off the automatic barring list (since 2017).** Sexual communication with a child (s.15A) was never added to the schedule that automatically bars offenders from working with children; the offences either side of it are listed. | Safeguarding Vulnerable Groups Act 2006 (Prescribed Criteria) Regs 2009 (`SI 2009/37`), Sch | [Card](https://uk-law-review.vercel.app/findings/e668a7b840) · [Law](https://www.legislation.gov.uk/uksi/2009/37/schedule/made) |
| 2 | **Same online grooming offence omitted from early-release exclusions.** Government stated grooming offences were excluded from one-third early release, but s.15A is missing from the exclusion schedule. | Criminal Justice Act 2003 (Early Release) Order (`SI 2026/953`), Sch | [Card](https://uk-law-review.vercel.app/findings/6c56abfa1b) · [Law](https://www.legislation.gov.uk/uksi/2026/953/schedule/made) |
| 3 | **Renters' Rights Act switched on in the wrong order.** Since 1 May 2026, priority-need homeless families issued a non-cooperation notice lost both the fallback relief duty and the restored main housing duty, read literally. | Housing Act 1996, ss.193(1A)(b), 193C; `SI 2026/421` | [Card](https://uk-law-review.vercel.app/findings/26f3950a3b) · [Law](https://www.legislation.gov.uk/ukpga/1996/52/section/193C) |
| 4 | **Children detained for murder are not automatically banned from guns.** A 4-month youth sentence triggers a 5-year automatic firearms prohibition; long-term detention under the Sentencing Code (including murder) does not. | Firearms Act 1968, s.21; Sentencing Act 2020, s.250 | [Card](https://uk-law-review.vercel.app/findings/343c3c3e44) · [Law](https://www.legislation.gov.uk/ukpga/1968/27/section/21) |
| 5 | **New "rape of a child under 16" offences (commencing March 2027) missing from automatic barring.** Still fixable by order before commencement. | Crime and Policing Act 2026, s.81; `SI 2009/37` | [Card](https://uk-law-review.vercel.app/findings/87a8db7830) · [Law](https://www.legislation.gov.uk/uksi/2009/37/schedule/made) |
| 6 | **One-digit drafting slip breaks drug-safety monitoring offences** for holders of new Windsor Framework UK-wide marketing authorisations. | Human Medicines Regulations 2012 (`SI 2012/1916`), reg 210A(1)(aa) | [Card](https://uk-law-review.vercel.app/findings/00fc077976) · [Law](https://www.legislation.gov.uk/uksi/2012/1916/regulation/210A) |
| 7 | **Lords print of the Immigration and Asylum Bill diverges from what MPs agreed.** Printed Clause 44(6)(b) points to the wrong subsection, making the bad-faith refusal rule vacuous. Fixable before Royal Assent. | Immigration and Asylum Bill, cl.44(6)(b) | [Card](https://uk-law-review.vercel.app/findings/d3d4d006b0) · [Bill](https://uk-law-review.vercel.app/bills/immigration-and-asylum-bill) |
| 8 | **Immigration detention extension safeguards pinned to the wrong officers.** Schedule 21 cross-references the wrong paragraph for authorising officers. | Crime and Courts Act 2013, Sch.21 para.42A(5) | [Card](https://uk-law-review.vercel.app/findings/b16210cc6d) · [Law](https://www.legislation.gov.uk/ukpga/2013/22/schedule/21/paragraph/42A) |
| 9 | **2025 non-dom capital gains tax relief cannot be claimed as drafted.** A misaimed reference inside Schedule 5 defeats the transitional relief written for former non-doms. | Taxation of Chargeable Gains Act 1992, Sch.5 para.1(6A) | [Card](https://uk-law-review.vercel.app/findings/17ec5e1601) · [Law](https://www.legislation.gov.uk/ukpga/1992/12/schedule/5) |
| 10 | **Land-trading anti-avoidance rule can never bite** because the enacted subsection says "P" where it means "R". | Income Tax Act 2007, s.517H(7) | [Card](https://uk-law-review.vercel.app/findings/7a9aee9955) · [Law](https://www.legislation.gov.uk/ukpga/2007/3/section/517H) |

Browse all 20 ranked stories at **[uk-law-review.vercel.app/stories](https://uk-law-review.vercel.app/stories)** or search all 430 entries at **[uk-law-review.vercel.app/explore](https://uk-law-review.vercel.app/explore)**.

---

## Live Bills before Parliament (fixable now)

Fixing a broken Act after Royal Assent can take years of parliamentary time. Fixing a Bill still in Parliament takes a single tabled amendment. The audit checked **2,474 amending instructions across 13 live Government Bills** and confirmed **144 defects** (including **31 strong**):

| Bill | Verified errors | Strong | Explorer |
| :--- | :---: | :---: | :--- |
| Energy Independence Bill | 20 | 5 | [View findings](https://uk-law-review.vercel.app/bills/energy-independence-bill) |
| Immigration and Asylum Bill | 14 | 5 | [View findings](https://uk-law-review.vercel.app/bills/immigration-and-asylum-bill) |
| Health Bill | 17 | 4 | [View findings](https://uk-law-review.vercel.app/bills/health-bill) |
| Railways Bill | 18 | 3 | [View findings](https://uk-law-review.vercel.app/bills/railways-bill) |
| Representation of the People Bill | 11 | 3 | [View findings](https://uk-law-review.vercel.app/bills/representation-of-the-people-bill) |
| Building Safety (Remediation of Unsafe Cladding etc) Bill | 19 | 2 | [View findings](https://uk-law-review.vercel.app/bills/building-safety-remediation-of-unsafe-cladding-etc-bill) |
| Civil Aviation (Consumer Protection and Regulatory Reform) Bill [HL] | 8 | 2 | [View findings](https://uk-law-review.vercel.app/bills/civil-aviation-consumer-protection-and-regulatory-reform-bill-hl) |
| Cyber Security and Resilience (Network and Information Systems) Bill | 8 | 2 | [View findings](https://uk-law-review.vercel.app/bills/cyber-security-and-resilience-network-and-information-systems-bill) |
| Social Housing Bill [HL] | 7 | 2 | [View findings](https://uk-law-review.vercel.app/bills/social-housing-bill-hl) |
| Courts and Tribunals Bill | 10 | 1 | [View findings](https://uk-law-review.vercel.app/bills/courts-and-tribunals-bill) |
| Finance Bill | 3 | 1 | [View findings](https://uk-law-review.vercel.app/bills/finance-bill) |
| Financial Services and Markets Bill [HL] | 2 | 1 | [View findings](https://uk-law-review.vercel.app/bills/financial-services-and-markets-bill-hl) |
| Commercial Payments Bill [HL] | 7 | 0 | [View findings](https://uk-law-review.vercel.app/bills/commercial-payments-bill-hl) |

---

## Audit by the numbers

| Metric | Count |
| :--- | ---: |
| Official UK instruments scanned | 220,093 |
| Statutory provisions scanned | 1,308,963 |
| Automated detector flags generated | 76,523 |
| Acts and regulations read in full by AI agents | 162 (975 chunks) |
| Live Bills before Parliament linted | 13 (2,474 instructions) |
| **Verified errors in law in force** | **286** (278 confirmed, 8 plausible across 144 instruments) |
| **Verified errors in live Bills** | **144** (31 strong, 40 moderate, 73 slips) |
| **Total verified findings published** | **430** |
| Enacted provisions still marked Prospective (never commenced) | 10,857 across 523 Acts |

---

## How the verification pipeline works

AI audits are worthless if they produce plausible-sounding hallucinations. Every published finding had to survive an adversarial pipeline grounded directly in official XML:

```text
  UK Statute Corpus (220,093 instruments / 1,308,963 provisions) + 13 Live Bills
                                       |
               +-----------------------+-----------------------+
               v                                               v
    Deterministic Detectors                         Full-Text AI Readers
    (76,523 raw flags: dangling refs,               (162 Acts/SIs across 975 chunks,
     dead exceptions, list omissions)                bilingual texts, guidance, Bills)
               |                                               |
               +-----------------------+-----------------------+
                                       v
                         Adversarial Skeptic Agents
                (Actively attempt to refute via Interpretation Act,
                  savings provisions, and unapplied amendments)
                                       |
                                       v
                        Live Official Source Verification
              (Re-checked against live legislation.gov.uk XML and
                 current Parliament Bill prints on 9 Dec 2026)
                                       |
                                       v
                       Independent Legal & Novelty Check
              (Verify unreported; exclude already-fixed/known items
                from featured findings and drop false positives)
                                       |
                                       v
                     430 Verified Findings (data/findings.json)
```

### What we checked and found clean (null results)

Publishing null results matters as much as publishing errors:
- **Statutory instruments made after enabling powers expired:** ~200 SIs screened across EUWA 2018 s.8, ECA 1972 s.2(2), REUL Act 2023, Coronavirus Act 2020, and Trade Act 2021. **Zero unlawful post-expiry SIs found.**

Read the full methodology, caveats, and 60-second UK law primer at **[uk-law-review.vercel.app/method](https://uk-law-review.vercel.app/method)**.

---

## Using the open dataset (`data/`)

The entire audit lives in two plain JSON files in [`data/`](data/):

- [`data/findings.json`](data/findings.json) - Array of all **430** verified findings with quotes, citations, legal analysis, plain-English headlines, and proposed fixes for live Bills.
- [`data/stats.json`](data/stats.json) - Corpus totals, detector counts, never-commenced provision counts, and the 1990-2025 time series of statutory amendments made by Acts vs ministerial statutory instruments.

### Key fields in `data/findings.json`

| Field | Description |
| :--- | :--- |
| `id` | Stable 10-character hex identifier (matches `/findings/<id>` on the live site) |
| `track` | `"law-in-force"` or `"live-bill"` |
| `provision` | Exact statutory citation (Act, section, subsection, schedule, or Bill clause) |
| `url` | Official `legislation.gov.uk`, `bills.parliament.uk`, or `gov.uk` source URL |
| `instrument` | Legislation identifier (e.g. `ukpga/1968/27`, `uksi/2009/37`) |
| `kind` | Defect category (`misaimed_reference`, `dangling_reference`, `strong`, `guidance_contradicts_law`, `bilingual_text_divergence`, etc.) |
| `verdict` | `"CONFIRMED"` or `"PLAUSIBLE"` |
| `score` | Consequence/severity score (1-10) |
| `quote` / `other` | Exact verbatim wording from the defective provision and the conflicting/referenced provision |
| `consequence` | Practical legal or real-world effect of the defect |
| `analysis` | Full step-by-step verification and refutation attempts |
| `fix` | Concrete drafting fix (populated for all 144 live-Bill findings) |
| `sources` | Structured list of verified official URLs |

### Quick start (Python & `jq`)

```python
import json

with open("data/findings.json") as f:
    findings = json.load(f)

# List all strong defects in live Bills before Parliament
strong_bill_bugs = [
    x for x in findings
    if x["track"] == "live-bill" and x["kind"] == "strong"
]
for item in strong_bill_bugs[:5]:
    print(item["bill"], "-", item["provision"])
    print("  Fix:", item.get("fix", ""))
```

```bash
# Count verified findings by track and verdict
jq 'group_by(.track) | map({track: .[0].track, count: length})' data/findings.json
```

---

## Help get these fixed

Treat this repository as an open bug tracker for UK legislation:

- **Parliament fixed one?** Open a **[Report a Fix](../../issues/new?template=report-fix.yml)** issue with the finding ID and link to the tabled amendment, correction slip, or amending SI.
- **Found a counter-reading or saving provision?** Open a **[Dispute a Finding](../../issues/new?template=dispute-finding.yml)** issue citing the authority (unapplied effect, transitional order, or judicial construction).
- **MPs, researchers, parliamentary clerks, charities, journalists:** You are free to cite, republish, and build directly on `data/findings.json` without permission.

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## Run the web explorer locally

Built with Next.js (App Router, static export) and Tailwind CSS. Requires Node 20+ and `pnpm`.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
pnpm build      # Static production export to out/
pnpm typecheck  # TypeScript check
pnpm lint       # ESLint
```

---

## Legal caveats

- **Not legal advice.** Do not rely on this dataset to determine legal rights, obligations, tax liabilities, or litigation strategy. Consult qualified counsel and the official statute book.
- **Judicial correction (*Inco Europe*).** Under *Inco Europe Ltd v First Choice Distribution* [2000] 1 WLR 586, UK courts can sometimes read words in or substitute an obviously intended reference where the drafting slip and intended wording are plain. A confirmed error means the enacted text on the page fails literally, creating ambiguity or compliance risk until Parliament amends it.
- **`legislation.gov.uk` editorial backlog.** Some Acts carry unapplied amendments on `legislation.gov.uk`. During verification, findings were checked against outstanding and prospective effects as well as as-enacted texts to distinguish drafting errors from editorial transcription slips.

---

## License and open data

- **Source code:** [MIT License](LICENSE).
- **Audit dataset & analysis (`data/`):** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **Statutory quotations:** Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) from `legislation.gov.uk`, and Parliamentary information licensed under the [Open Parliament Licence v3.0](https://www.parliament.uk/site-information/copyright-parliament/open-parliament-licence/).
- **Research infrastructure:** Initial bulk scans drew on the `legislation.gov.uk` corpus via the i.AI Lex export and Lexifina UK mirror; prior-art and novelty checks used [Valyu](https://www.valyu.ai).
