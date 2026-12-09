import Link from "next/link";
import { formatDateLong } from "@/lib/format";

export function Footer({ generated }: { generated: string }) {
  const verifiedDate = formatDateLong(generated);

  return (
    <footer className="bg-[#17141A] text-white">
      <div className="valyu-container pt-14 pb-10">
        <div className="flex flex-col justify-between gap-10 pb-10 lg:flex-row">
          <div className="max-w-[340px]">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="valyu-mono inline-flex h-6 w-6 items-center justify-center bg-[#5E3454] text-[11px] font-medium text-white">
                §
              </span>
              <span className="text-[16px] font-semibold tracking-[-0.02em] text-white">
                AI Review of UK Law
              </span>
            </div>
            <p className="text-[14px] leading-[1.58] text-[#9A96A0]">
              Automated audit of drafting errors in UK legislation in force and Bills before
              Parliament, verified against official texts. Not legal advice.
            </p>
            <p className="mt-3 text-[14px] font-semibold leading-[1.58] text-[#CBC8D0]">
              Disclaimer: this site is entirely managed and maintained by AI.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="https://github.com/yorkeccak/uk-law-review"
                target="_blank"
                rel="noopener noreferrer"
                className="valyu-mono inline-flex items-center gap-2 text-[12px] text-[#CBC8D0] underline decoration-[#6F6B75] underline-offset-4 hover:text-[#C7E04A] hover:decoration-[#C7E04A]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-[14px] w-[14px] shrink-0 fill-current"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
                GitHub ↗
              </a>
              <a
                href="https://www.valyu.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="valyu-mono inline-flex items-center gap-2 text-[12px] text-[#CBC8D0] underline decoration-[#6F6B75] underline-offset-4 hover:text-[#C7E04A] hover:decoration-[#C7E04A]"
              >
                Researched with Valyu ↗
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div className="flex flex-col gap-2.5">
              <div className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8894]">
                Findings
              </div>
              <Link href="/" className="text-[14px] text-[#CBC8D0] hover:text-white">
                Home
              </Link>
              <Link href="/stories" className="text-[14px] text-[#CBC8D0] hover:text-white">
                Top stories
              </Link>
              <Link href="/bills" className="text-[14px] text-[#CBC8D0] hover:text-white">
                Bills in Parliament
              </Link>
              <Link href="/law" className="text-[14px] text-[#CBC8D0] hover:text-white">
                Law in force
              </Link>
              <Link href="/explore" className="text-[14px] text-[#CBC8D0] hover:text-white">
                Explore all
              </Link>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8894]">
                Investigations &amp; Method
              </div>
              <Link href="/investigations" className="text-[14px] text-[#CBC8D0] hover:text-white">
                All investigations
              </Link>
              <Link
                href="/investigations/never-commenced"
                className="text-[14px] text-[#CBC8D0] hover:text-white"
              >
                Never-commenced law
              </Link>
              <Link
                href="/investigations/statute-book-numbers"
                className="text-[14px] text-[#CBC8D0] hover:text-white"
              >
                Statute book numbers
              </Link>
              <Link href="/method" className="text-[14px] text-[#CBC8D0] hover:text-white">
                How we did it
              </Link>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="valyu-mono text-[11px] uppercase tracking-[0.08em] text-[#8C8894]">
                Official Sources
              </div>
              <a
                href="https://www.legislation.gov.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-[#CBC8D0] hover:text-white"
              >
                legislation.gov.uk ↗
              </a>
              <a
                href="https://bills.parliament.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-[#CBC8D0] hover:text-white"
              >
                bills.parliament.uk ↗
              </a>
              <a
                href="https://www.valyu.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-[#CBC8D0] hover:text-white"
              >
                valyu.ai ↗
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-5 border-t border-[#2C2830] pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <a
              href="https://www.valyu.ai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Researched with Valyu"
              className="inline-block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/valyu-logo.svg"
                alt="Valyu"
                className="valyu-logo-on-dark block h-7 w-auto opacity-90"
              />
            </a>
            <span className="valyu-mono text-[11.5px] text-[#8C8894]">
              Researched with Valyu
            </span>
          </div>
          <div className="valyu-mono flex items-center gap-2.5 text-[11.5px]">
            <span className="inline-block h-[7px] w-[7px] rounded-full bg-[#C7E04A]" />
            <span className="text-[#CBC8D0]">Verified against live text on {verifiedDate}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
