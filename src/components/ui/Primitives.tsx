import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  inverse = false,
  className,
}: {
  children: ReactNode;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "type-eyebrow",
        inverse ? "text-[var(--gold-500)]" : "text-[var(--gold-700)]",
        className
      )}
    >
      {children}
    </p>
  );
}

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: ReactNode;
  variant?: "neutral" | "gold" | "navy" | "placeholder";
  className?: string;
}) {
  const styles = {
    neutral:
      "border border-[var(--border)] bg-[var(--ivory-100)] text-[var(--navy-900)]",
    gold: "border border-[var(--gold-500)]/40 bg-[var(--gold-200)]/60 text-[var(--gold-700)]",
    navy: "border border-[var(--navy-800)] bg-[var(--navy-900)] text-[var(--ivory-50)]",
    placeholder:
      "border border-[var(--warning)]/40 bg-[#FFF8EB] text-[var(--warning)]",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[999px] px-3 py-1 text-[12px] font-medium tracking-[0.04em] leading-none",
        styles,
        className
      )}
    >
      {children}
    </span>
  );
}

export function PlaceholderNotice({
  label = "Client-Supplied Content Pending",
  detail,
  inverse = false,
  className,
}: {
  label?: string;
  detail?: string;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[10px] border px-3.5 py-2 text-[12px] leading-[18px]",
        inverse
          ? "border-[var(--gold-500)]/40 bg-[var(--navy-950)]/70 text-[var(--gold-400)]"
          : "border-[var(--warning)]/35 bg-[#FFFBF2] text-[var(--warning)]",
        className
      )}
      role="note"
    >
      <span className="font-mono font-medium uppercase tracking-[0.08em]">
        [Placeholder · {label}]
      </span>
      {detail ? <span className="ml-2 opacity-90">{detail}</span> : null}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  inverse = false,
  align = "left",
  action,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  inverse?: boolean;
  align?: "left" | "split";
  action?: ReactNode;
  className?: string;
}) {
  if (align === "split") {
    return (
      <div
        className={cn(
          "flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b pb-8 mb-12",
          inverse ? "border-[var(--border-inverse)]" : "border-[var(--border)]",
          className
        )}
      >
        <div className="max-w-2xl">
          <Eyebrow inverse={inverse}>{eyebrow}</Eyebrow>
          <h2
            className={cn(
              "type-h2 mt-3",
              inverse ? "text-[var(--ivory-50)]" : "text-[var(--navy-900)]"
            )}
          >
            {title}
          </h2>
          {description ? (
            <p
              className={cn(
                "type-body mt-4 pbo-reading",
                inverse
                  ? "text-[var(--text-inverse-muted)]"
                  : "text-[var(--text-muted)]"
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    );
  }

  return (
    <div className={cn("max-w-3xl mb-12", className)}>
      <Eyebrow inverse={inverse}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "type-h2 mt-3",
          inverse ? "text-[var(--ivory-50)]" : "text-[var(--navy-900)]"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "type-body mt-4 pbo-reading",
            inverse
              ? "text-[var(--text-inverse-muted)]"
              : "text-[var(--text-muted)]"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
