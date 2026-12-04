import type { Metadata } from "next";
import { HeroImage } from "@/components/sections/HeroImage";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | PBO Global Consults",
  description:
    "Website terms of use, intellectual property, and advisory disclaimer for PBO Global Consults.",
};

export default function TermsPage() {
  return (
    <>
      <HeroImage
        breadcrumbs={[{ label: "Terms & Conditions" }]}
        eyebrow="Legal & Compliance"
        title="Terms & Conditions"
        description="Website terms of use, intellectual property protections, and confidentiality disclaimers for PBO Global Consults Ltd."
        imageSrc="/images/corporate/african-consultant-braids.jpg"
        imageAlt="Executive advisory counsel and governance standards"
        imagePosition="upper"
      />

      <section className="bg-[var(--ivory-50)] pbo-section">
        <div className="pbo-container">
          <div className="max-w-[760px]">
            <p className="type-small text-[var(--text-muted)]">
              Last updated: December 2026
            </p>

            <div className="mt-8 space-y-8 border-t border-[var(--border)] pt-8">
              <section>
                <h2 className="type-h3 text-[var(--navy-900)]">
                  1. Informational Purpose Only
                </h2>
                <p className="type-body mt-3 text-[var(--text-muted)]">
                  Materials published on this website, including insights,
                  articles, market analyses, and service summaries, are provided
                  for general informational purposes and do not constitute
                  formal strategic, financial, legal, tax, or investment advice.
                  Client advisory engagements are governed solely by executed
                  engagement letters.
                </p>
              </section>

              <section>
                <h2 className="type-h3 text-[var(--navy-900)]">
                  2. Intellectual Property
                </h2>
                <p className="type-body mt-3 text-[var(--text-muted)]">
                  All trademarks, brand marks, visual frameworks, and original
                  publications displayed on this website belong to{" "}
                  {SITE_CONFIG.legalName} or its licensors and may not be
                  reproduced or distributed commercially without prior written
                  consent.
                </p>
              </section>

              <section>
                <h2 className="type-h3 text-[var(--navy-900)]">
                  3. Confidentiality of Enquiries
                </h2>
                <p className="type-body mt-3 text-[var(--text-muted)]">
                  Submission of an enquiry form or consultation request does not
                  create an advisor-client fiduciary relationship until a formal
                  mandate agreement is signed. Please refrain from transmitting
                  unsolicited proprietary or regulated personal records prior to
                  receiving NDA clearance.
                </p>
              </section>

              <section>
                <h2 className="type-h3 text-[var(--navy-900)]">
                  4. Governing Framework
                </h2>
                <p className="type-body mt-3 text-[var(--text-muted)]">
                  Jurisdiction, dispute resolution, and entity registration
                  disclosures reflect {SITE_CONFIG.legalName} (
                  {SITE_CONFIG.registrationNumber}) and confirmed regional
                  corporate filings across Abuja, Dubai, and London.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
