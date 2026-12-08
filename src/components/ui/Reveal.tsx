"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll-triggered upward fade reveal matching the reference `/about` scroll rhythm
 * (`opacity: 0, translateY(40px)` -> `opacity: 1, transform: none`), with optional
 * inner-page masked glide for headlines.
 */
export function Reveal({
  children,
  delay = 0,
  duration,
  direction = "up",
  mask = false,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "left" | "right" | "fade";
  mask?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const pathname = usePathname();
  const isInner = pathname !== "/";

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  // Inner pages support masked text-reveal glides with quintic ease [0.16, 1, 0.3, 1]
  if (isInner && mask) {
    return (
      <div className={cn("overflow-hidden pb-[0.15em] -mb-[0.15em]", className)}>
        <motion.div
          initial={{ y: "104%", opacity: 0.01 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{
            duration: duration ?? 0.9,
            delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="will-change-transform"
        >
          {children}
        </motion.div>
      </div>
    );
  }

  // Unified `/about`-style scroll reveal: crisp upward 40px fade glide across all sections
  const initialState =
    direction === "fade" ? { opacity: 0 } : { opacity: 0, y: 40 };

  return (
    <motion.div
      initial={initialState}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: duration ?? 0.78,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
