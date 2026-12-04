import { ChevronRight } from "lucide-react";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  inverse = false,
}: {
  items: BreadcrumbItem[];
  inverse?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-[13px] font-medium">
        <li>
          <Link
            href="/"
            className={
              inverse
                ? "text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
                : "text-[var(--text-muted)] hover:text-[var(--navy-900)]"
            }
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              <ChevronRight
                className={
                  inverse
                    ? "h-3.5 w-3.5 text-[var(--gold-500)]"
                    : "h-3.5 w-3.5 text-[var(--gold-700)]"
                }
                aria-hidden="true"
              />
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    inverse ? "text-[var(--ivory-50)]" : "text-[var(--navy-900)]"
                  }
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={
                    inverse
                      ? "text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
                      : "text-[var(--text-muted)] hover:text-[var(--navy-900)]"
                  }
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
