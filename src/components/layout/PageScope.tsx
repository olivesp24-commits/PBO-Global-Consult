"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function PageScope({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <div
      data-page-scope={isHome ? "home" : "inner"}
      className="flex-1 flex flex-col"
    >
      {children}
    </div>
  );
}
