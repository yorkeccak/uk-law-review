import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-[var(--line-soft)] bg-[var(--surface-1)]">
      <div className="valyu-container py-3">
        <ol className="valyu-mono flex flex-wrap items-center gap-2 text-[11.5px] text-[var(--muted)]">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[var(--faint)]">
                    /
                  </span>
                )}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="text-[var(--slate)] transition-colors hover:text-[var(--plum)] hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className="max-w-[420px] truncate text-[var(--ink)]"
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
