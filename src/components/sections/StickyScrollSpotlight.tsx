"use client";

import {
  Compass,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export interface StickySpotlightStep {
  id: string;
  badge: string;
  title: string;
  subtitle?: string;
  description?: string;
  paragraphs?: string[];
  activitiesHeading?: string;
  activities?: string[];
  highlightLabel?: string;
  highlightText?: string;
}

const STEP_ICONS = [
  Compass,
  Layers,
  Target,
  ShieldCheck,
  Sparkles,
  TrendingUp,
];

const GLOW_GRADIENTS = [
  "radial-gradient(circle at 88% 12%, rgba(201, 169, 110, 0.28) 0%, transparent 58%)",
  "radial-gradient(circle at 88% 12%, rgba(64, 130, 196, 0.25) 0%, transparent 58%)",
  "radial-gradient(circle at 88% 12%, rgba(217, 192, 142, 0.28) 0%, transparent 58%)",
  "radial-gradient(circle at 88% 12%, rgba(164, 128, 68, 0.28) 0%, transparent 58%)",
  "radial-gradient(circle at 88% 12%, rgba(88, 152, 198, 0.24) 0%, transparent 58%)",
  "radial-gradient(circle at 88% 12%, rgba(201, 169, 110, 0.28) 0%, transparent 58%)",
];

/**
 * Two-column scroll-linked sticky spotlight matching the `/about` Our Approach mechanic:
 * pins a dynamic showcase card on the left (`duration-700` state crossfade) while
 * scrolling steps on the right fade between `opacity-100` (active) and `opacity-40`
 * (`transition-opacity duration-500`) with illuminated timeline markers.
 */
export function StickyScrollSpotlight({
  eyebrow,
  headline,
  intro,
  steps,
  imageSrc,
  imageAlt,
  background = "surface",
  id,
}: {
  eyebrow: string;
  headline: string;
  intro?: string;
  steps: StickySpotlightStep[];
  imageSrc?: string;
  imageAlt?: string;
  background?: "surface" | "ivory" | "navy";
  id?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (steps.length <= 1) return;

    let frameId = 0;

    const updateActiveStep = () => {
      const focalY = window.innerHeight * 0.44;
      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - focalY);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = idx;
        }
      });

      setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex));
    };

    const handleScrollOrResize = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateActiveStep);
    };

    frameId = requestAnimationFrame(updateActiveStep);
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [steps.length]);

  const scrollToStep = (idx: number) => {
    setActiveIndex(idx);
    const el = stepRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const activeStep = steps[activeIndex] ?? steps[0];
  const ActiveIcon = STEP_ICONS[activeIndex % STEP_ICONS.length];
  const activeGlow = GLOW_GRADIENTS[activeIndex % GLOW_GRADIENTS.length];
  const isDark = background === "navy";

  const sectionBgClass =
    background === "navy"
      ? "bg-[var(--navy-900)] text-[var(--ivory-50)] border-b border-[var(--border-inverse)]"
      : background === "ivory"
      ? "bg-[var(--ivory-50)] border-b border-[var(--border)]"
      : "bg-[var(--surface)] border-b border-[var(--border)]";

  const numeralLabel = String(activeIndex + 1).padStart(2, "0");

  return (
    <section id={id} className={cn("pbo-section", sectionBgClass)}>
      <div className="pbo-container">
        <div className="max-w-3xl mb-12 lg:mb-16">
          <Reveal>
            <Eyebrow inverse={isDark}>{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal mask delay={0.08}>
            <h2
              className={cn(
                "type-h2 mt-3",
                isDark ? "text-[#F4F8F6]" : "text-[var(--navy-900)]"
              )}
            >
              {headline}
            </h2>
          </Reveal>
          {intro ? (
            <Reveal delay={0.14}>
              <p
                className={cn(
                  "type-body-lg mt-4 pbo-reading",
                  isDark
                    ? "text-[var(--text-inverse-muted)]"
                    : "text-[var(--text-muted)]"
                )}
              >
                {intro}
              </p>
            </Reveal>
          ) : null}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Showcase Card (Left) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <Reveal>
              <div
                className={cn(
                  "relative overflow-hidden rounded-[16px] border p-8 sm:p-9 shadow-2xl min-h-[380px] sm:min-h-[420px] flex flex-col justify-between transition-all duration-700",
                  isDark
                    ? "bg-[#061126] border-[var(--gold-500)]/35"
                    : "bg-[var(--navy-950)] border-[var(--gold-500)]/30"
                )}
              >
                {imageSrc ? (
                  <>
                    <Image
                      src={imageSrc}
                      alt={imageAlt || headline}
                      fill
                      sizes="(max-width: 1024px) 100vw, 460px"
                      className="object-cover object-center opacity-22 transition-transform duration-700"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-br from-[#050E21]/92 via-[#071530]/84 to-[#050E21]/95"
                    />
                  </>
                ) : null}

                {/* Dynamic soft corner glow shifting smoothly per active step */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-all duration-700"
                  style={{ backgroundImage: activeGlow }}
                />

                {/* Top Badge & Dynamic Icon */}
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="inline-flex items-center rounded-tl-[8px] rounded-br-[8px] border border-[var(--gold-500)]/45 bg-[var(--gold-500)]/12 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-400)] transition-all duration-700">
                    {activeStep.badge}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-tl-[10px] rounded-br-[10px] border border-[var(--gold-500)]/40 bg-[var(--navy-900)]/90 text-[var(--gold-400)] transition-all duration-700">
                    <ActiveIcon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                  </div>
                </div>

                {/* Middle Active Step Spotlight */}
                <div
                  key={activeStep.id}
                  className="relative z-10 my-7 transition-all duration-700"
                >
                  <span
                    aria-hidden="true"
                    className="block font-display text-[56px] sm:text-[64px] font-bold leading-none text-[var(--gold-500)]/20 select-none"
                  >
                    {numeralLabel}
                  </span>
                  <h3 className="font-display text-[26px] sm:text-[30px] leading-[1.15] font-bold tracking-[-0.02em] text-[#F4F8F6] mt-2">
                    {activeStep.title}
                  </h3>
                  {activeStep.subtitle ? (
                    <p className="mt-2 text-[14px] font-semibold text-[var(--gold-400)]">
                      {activeStep.subtitle}
                    </p>
                  ) : null}
                  {activeStep.highlightText ? (
                    <p className="mt-4 border-l-2 border-[var(--gold-500)]/70 pl-3.5 text-[14px] leading-relaxed text-[rgba(232,221,208,0.88)]">
                      {activeStep.highlightLabel ? (
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--gold-400)] mr-1.5">
                          {activeStep.highlightLabel}
                        </span>
                      ) : null}
                      {activeStep.highlightText}
                    </p>
                  ) : activeStep.description ? (
                    <p className="mt-4 text-[14px] leading-relaxed text-[rgba(232,221,208,0.86)] line-clamp-3">
                      {activeStep.description}
                    </p>
                  ) : activeStep.paragraphs?.[0] ? (
                    <p className="mt-4 text-[14px] leading-relaxed text-[rgba(232,221,208,0.86)] line-clamp-3">
                      {activeStep.paragraphs[0]}
                    </p>
                  ) : null}
                </div>

                {/* Bottom Progress Dots */}
                <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[rgba(232,221,208,0.72)]">
                    Step {activeIndex + 1} of {steps.length}
                  </span>
                  <div className="flex items-center gap-2" role="tablist" aria-label="Approach stages">
                    {steps.map((s, idx) => {
                      const isCurrent = idx === activeIndex;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => scrollToStep(idx)}
                          aria-label={`Jump to ${s.title}`}
                          aria-selected={isCurrent}
                          role="tab"
                          className={cn(
                            "h-2 rounded-full transition-all duration-500 cursor-pointer",
                            isCurrent
                              ? "w-7 bg-[var(--gold-500)]"
                              : "w-2 bg-white/25 hover:bg-white/50"
                          )}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Scrollable Timeline Steps (Right) */}
          <div className="lg:col-span-7">
            <div
              className={cn(
                "relative border-l pl-7 sm:pl-10 space-y-4",
                isDark ? "border-[var(--border-inverse)]" : "border-[var(--border)]"
              )}
            >
              {steps.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={step.id}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    onClick={() => scrollToStep(idx)}
                    className={cn(
                      "relative min-h-[30vh] md:min-h-[38vh] py-6 md:py-8 flex flex-col justify-center cursor-pointer transition-opacity duration-500",
                      isActive
                        ? "opacity-100"
                        : "opacity-40 hover:opacity-75"
                    )}
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-[33px] sm:-left-[45px] top-1/2 -translate-y-1/2 h-3 w-3 rounded-full transition-all duration-500",
                        isActive
                          ? "bg-[var(--gold-500)] scale-110 ring-4 ring-[var(--gold-500)]/20"
                          : isDark
                          ? "bg-[var(--navy-950)] border-2 border-[var(--border-inverse)]"
                          : "bg-[var(--surface)] border-2 border-[var(--border-strong)]"
                      )}
                    />

                    <div
                      className={cn(
                        "rounded-[12px] border p-7 sm:p-8 transition-all duration-500",
                        isDark
                          ? isActive
                            ? "border-[var(--gold-500)]/70 bg-[var(--navy-950)]/75 shadow-lg"
                            : "border-[var(--border-inverse)] bg-[var(--navy-950)]/45"
                          : isActive
                          ? "border-[var(--gold-500)]/70 bg-[var(--ivory-50)] shadow-md"
                          : "border-[var(--border)] bg-[var(--ivory-50)]/70"
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-[12px] font-semibold tracking-[0.14em] transition-colors duration-500",
                          isActive
                            ? isDark
                              ? "text-[var(--gold-400)]"
                              : "text-[var(--gold-700)]"
                            : isDark
                            ? "text-[var(--text-inverse-muted)]"
                            : "text-[var(--text-muted)]"
                        )}
                      >
                        {step.badge}
                      </span>

                      <h3
                        className={cn(
                          "type-h3 mt-2.5",
                          isDark ? "text-[#F4F8F6]" : "text-[var(--navy-900)]"
                        )}
                      >
                        {step.title}
                      </h3>

                      {step.subtitle ? (
                        <p
                          className={cn(
                            "mt-1.5 text-[14px] font-semibold",
                            isDark ? "text-[var(--gold-400)]" : "text-[var(--gold-700)]"
                          )}
                        >
                          {step.subtitle}
                        </p>
                      ) : null}

                      {step.description ? (
                        <p
                          className={cn(
                            "type-body mt-3 leading-relaxed",
                            isDark
                              ? "text-[var(--text-inverse-muted)]"
                              : "text-[var(--text-muted)]"
                          )}
                        >
                          {step.description}
                        </p>
                      ) : null}

                      {step.paragraphs?.length ? (
                        <div className="mt-3 space-y-3">
                          {step.paragraphs.map((p) => (
                            <p
                              key={p}
                              className={cn(
                                "type-body leading-relaxed",
                                isDark
                                  ? "text-[var(--text-inverse-muted)]"
                                  : "text-[var(--text-muted)]"
                              )}
                            >
                              {p}
                            </p>
                          ))}
                        </div>
                      ) : null}

                      {step.activities?.length ? (
                        <div className="mt-5">
                          <p
                            className={cn(
                              "font-mono text-[11px] font-semibold uppercase tracking-[0.12em]",
                              isDark ? "text-[var(--gold-400)]" : "text-[var(--navy-900)]"
                            )}
                          >
                            {step.activitiesHeading || "Key activities"}
                          </p>
                          <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {step.activities.map((activity) => (
                              <li
                                key={activity}
                                className={cn(
                                  "type-small flex items-start gap-2",
                                  isDark
                                    ? "text-[var(--text-inverse-muted)]"
                                    : "text-[var(--ink-600)]"
                                )}
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--gold-500)]"
                                />
                                <span>{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {step.highlightText ? (
                        <div
                          className={cn(
                            "mt-5 border-t pt-4",
                            isDark ? "border-[var(--border-inverse)]" : "border-[var(--border)]"
                          )}
                        >
                          <p
                            className={cn(
                              "type-small",
                              isDark ? "text-[var(--ivory-50)]" : "text-[var(--ink-900)]"
                            )}
                          >
                            {step.highlightLabel ? (
                              <span
                                className={cn(
                                  "font-mono text-[11px] font-semibold uppercase tracking-[0.12em] mr-1.5",
                                  isDark ? "text-[var(--gold-400)]" : "text-[var(--gold-700)]"
                                )}
                              >
                                {step.highlightLabel}
                              </span>
                            ) : null}
                            {step.highlightText}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
