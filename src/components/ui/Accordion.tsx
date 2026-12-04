"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

export function Accordion({
  items,
  className,
}: {
  items: AccordionItemData[];
  className?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div
      className={cn(
        "divide-y divide-[var(--border)] border-y border-[var(--border)]",
        className
      )}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`acc-panel-${item.id}`}
              id={`acc-btn-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full min-h-[56px] items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--navy-700)] cursor-pointer"
            >
              <span className="type-h4 text-[var(--navy-900)]">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 stroke-[1.5] text-[var(--gold-700)] transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>
            <div
              id={`acc-panel-${item.id}`}
              role="region"
              aria-labelledby={`acc-btn-${item.id}`}
              hidden={!isOpen}
              className="pb-6 pr-8"
            >
              <p className="type-body text-[var(--text-muted)] pbo-reading">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
