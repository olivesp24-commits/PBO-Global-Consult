"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * On inner pages (non-home), applies NYEIB's 12ms per-character upward slide animation.
 * On the homepage (`/`), renders plain untouched text.
 */
export function AnimatedButtonLabel({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/" || typeof children !== "string") {
    return <span>{children}</span>;
  }

  const chars = Array.from(children);
  return (
    <span className="pbo-btn-chars" aria-label={children}>
      {chars.map((char, idx) => (
        <span
          key={`${idx}-${char}`}
          aria-hidden="true"
          className="pbo-char"
          style={{ transitionDelay: `${idx * 12}ms` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
