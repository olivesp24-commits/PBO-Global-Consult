import type { Metadata } from "next";
import { CaseStudiesFilterGrid } from "@/components/sections/CaseStudiesFilterGrid";
import { ClientLogosSection } from "@/components/sections/ClientLogosSection";
import { CTABand } from "@/components/sections/CTABand";
import { HeroImage } from "@/components/sections/HeroImage";
import { CASE_STUDIES } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Case Studies | PBO Global Consults",
  description:
    "Explore PBO Global Consults' structured case study frameworks across strategy, corporate finance, operations, M&A, and sustainability.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <HeroImage
        breadcrumbs={[{ label: "Case Studies" }]}
        eyebrow="Verified Impact Standards"
        title="Case studies structured around measurable enterprise outcomes."
        description="Filter client mandates by sector and advisory practice. Anonymised client templates indicate where verified engagement results await formal publication approval."
        imageSrc="/images/case-studies-hero.jpg"
        imageAlt="Senior corporate advisors and investors reviewing infrastructure and growth briefs"
        imagePosition="upper"
      />

      <section className="bg-[var(--ivory-50)] pbo-section">
        <div className="pbo-container">
          <CaseStudiesFilterGrid studies={CASE_STUDIES} />
        </div>
      </section>

      <ClientLogosSection background="surface" />

      <CTABand />
    </>
  );
}
