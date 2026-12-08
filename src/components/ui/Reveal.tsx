"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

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

  // Inner pages adopt NYEIB masked text-reveal motion & quintic ease [0.16, 1, 0.3, 1]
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

  const initialOffset =
    direction === "up"
      ? { opacity: 0, y: isInner ? 22 : 24 }
      : direction === "left"
      ? { opacity: 0, x: -24 }
      : direction === "right"
      ? { opacity: 0, x: 24 }
      : { opacity: 0 };

  return (
    <motion.div
      initial={initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: duration ?? (isInner ? 0.85 : 0.55),
        delay,
        ease: isInner ? [0.16, 1, 0.3, 1] : [0.2, 0, 0, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
