"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { TESTIMONIALS } from "@/content/site";
import { TestimonialCard } from "@/components/ui/Cards";
import { SectionHeader } from "@/components/ui/Primitives";

/**
 * Design System §6.10 & §8:
 * Keyboard-accessible TestimonialSlider with no autoplay.
 */
export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index];

  function prev() {
    setIndex((i) => (i - 1 + total) % total);
  }

  function next() {
    setIndex((i) => (i + 1) % total);
  }

  return (
    <section
      aria-label="Client Endorsements"
      className="bg-[var(--ivory-100)] pbo-section border-t border-[var(--border)]"
    >
      <div className="pbo-container">
        <SectionHeader
          eyebrow="Client Perspectives"
          title="Executive endorsements held to a strict verification standard."
          description="Only testimonials with explicit written client approval publish on the live platform. Slots below illustrate the editorial layout pending client sign-off."
          align="split"
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center border border-[var(--navy-900)] bg-[var(--surface)] text-[var(--navy-900)] hover:bg-[var(--navy-900)] hover:text-[var(--ivory-50)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              </button>
              <span
                aria-live="polite"
                className="px-3 font-mono text-[13px] text-[var(--navy-900)]"
              >
                0{index + 1} / 0{total}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center border border-[var(--navy-900)] bg-[var(--surface)] text-[var(--navy-900)] hover:bg-[var(--navy-900)] hover:text-[var(--ivory-50)] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              </button>
            </div>
          }
        />

        <div className="max-w-4xl">
          <TestimonialCard item={active} />
        </div>
      </div>
    </section>
  );
}
