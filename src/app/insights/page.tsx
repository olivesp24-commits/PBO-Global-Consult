import type { Metadata } from "next";
import { CTABand } from "@/components/sections/CTABand";
import { HeroImage } from "@/components/sections/HeroImage";
import { InsightsFilterGrid } from "@/components/sections/InsightsFilterGrid";
import { INSIGHTS } from "@/content/insights";

export const metadata: Metadata = {
  title: "Insights & Publications | PBO Global Consults",
  description:
    "Executive articles, corporate strategy insights, industry reports, market analyses, white papers, and quarterly business outlooks from PBO Global Consults.",
};

export default function InsightsPage() {
  return (
    <>
      <HeroImage
        breadcrumbs={[{ label: "Insights & Publications" }]}
        eyebrow="Research & Perspectives"
        title="Executive thinking on strategy, capital, and institutional resilience."
        description="Articles, industry reports, market analyses, white papers, and quarterly outlooks prepared across our nine advisory practices."
        imageSrc="/images/insights-hero.jpg"
        imageAlt="Executive research library and briefing room with bound reports"
      />

      <section className="bg-[var(--ivory-50)] pbo-section">
        <div className="pbo-container">
          <InsightsFilterGrid insights={INSIGHTS} />
        </div>
      </section>

      <CTABand />
    </>
  );
}
