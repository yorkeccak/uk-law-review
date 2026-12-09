# Contributing

This project tracks verifiable textual and structural errors in UK legislation and live Parliamentary Bills. Contributions from lawyers, parliamentary drafters, researchers, journalists, and engineers are welcome.

## Ways to contribute

### 1. Report that Parliament fixed an error
If a finding in `data/findings.json` has been resolved by a tabled Bill amendment, an amending Act or Statutory Instrument, a Queen's/King's Printer correction slip, or an editorial update on `legislation.gov.uk`:
- Open a **Report a Fix** issue with the finding ID (e.g. `e668a7b840`) and the official link proving the fix.

### 2. Dispute a finding
If a finding is a false positive, rescued by an overlooked saving/transitional provision, superseded by an unapplied effect, or already resolved by binding case law:
- Open a **Dispute a Finding** issue with the finding ID and primary legal authority.

### 3. Improve the web explorer or data tooling
1. Fork the repository and create a branch from `main`.
2. Install dependencies with `pnpm install`.
3. Run `pnpm typecheck`, `pnpm lint`, and `pnpm build` before opening a pull request.
4. Keep changes focused and ensure `data/findings.json` remains valid JSON matching `src/lib/types.ts`.

## Standards for legal claims

- Every claim must cite a primary official source (`legislation.gov.uk`, `bills.parliament.uk`, `hansard.parliament.uk`, `gov.uk`, or a reported judgment).
- Plain-English summaries must stay strictly faithful to the legal scope (for example, distinguishing automatic barring from discretionary barring, or literal textual defects from statutory invalidity).
- This repository is not legal advice.
