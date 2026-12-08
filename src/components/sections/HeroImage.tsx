"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Primitives";

function splitHeadlineAccent(title: string, highlight?: string) {
  if (highlight) {
    const idx = title.toLowerCase().indexOf(highlight.toLowerCase());
    if (idx !== -1) {
      return {
        before: title.slice(0, idx),
        accent: title.slice(idx, idx + highlight.length),
        after: title.slice(idx + highlight.length),
      };
    }
  }

  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    return { before: "", accent: title, after: "" };
  }

  const accentWordCount = words.length >= 5 ? 2 : 1;
  const splitIdx = words.length - accentWordCount;
  return {
    before: `${words.slice(0, splitIdx).join(" ")} `,
    accent: words.slice(splitIdx).join(" "),
    after: "",
  };
}

/**
 * Inner-page 100svh editorial hero featuring NYEIB-inspired masked staggered reveals,
 * two-tone luminous accent headline distribution, and warm ivory subcopy.
 */
export function HeroImage({
  eyebrow,
  title,
  highlight,
  description,
  imageSrc,
  imageAlt = "",
  imagePosition = "center",
}: {
  breadcrumbs?: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  highlight?: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  imagePosition?: "center" | "upper";
}) {
  const prefersReduced = useReducedMotion();
  const { before, accent, after } = splitHeadlineAccent(title, highlight);

  return (
    <section className="relative isolate min-h-[100svh] flex items-center justify-center bg-[var(--navy-950)] text-[var(--ivory-50)] overflow-hidden pt-32 pb-20 border-b border-[var(--border-inverse)]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className={`-z-20 object-cover opacity-45 ${
          imagePosition === "upper" ? "object-[50%_20%]" : "object-center"
        }`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#050E21]/85 via-[#050E21]/75 to-[#050E21]/92"
      />

      <div className="pbo-container relative z-10 w-full text-center flex flex-col items-center">
        <div className="max-w-4xl mx-auto">
          {eyebrow ? (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0, ease: [0.16, 1, 0.3, 1] }}
            >
              <Eyebrow inverse>{eyebrow}</Eyebrow>
            </motion.div>
          ) : null}

          <div
            className={`overflow-hidden pb-[0.15em] -mb-[0.15em] ${
              eyebrow ? "mt-4" : ""
            }`}
          >
            <motion.h1
              initial={prefersReduced ? false : { y: "105%", opacity: 0.01 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 1.0,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="type-h1 text-[#F4F8F6] will-change-transform"
            >
              {before}
              <span className="text-[var(--gold-400)] drop-shadow-[0_0_28px_rgba(201,169,110,0.38)]">
                {accent}
              </span>
              {after}
            </motion.h1>
          </div>

          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: 0.75,
              delay: 0.18,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mx-auto mt-7 h-[2px] w-20 bg-[var(--gold-500)] origin-center"
          />

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.95,
              delay: 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="type-body-lg mx-auto mt-7 text-[var(--text-inverse-muted)] pbo-reading"
          >
            {description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
