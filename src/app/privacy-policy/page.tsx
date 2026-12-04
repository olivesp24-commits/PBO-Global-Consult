import type { Metadata } from "next";
import { HeroImage } from "@/components/sections/HeroImage";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy | PBO Global Consults",
  description:
    "Privacy Policy and data protection notice for PBO Global Consults covering corporate enquiries, consultations, and analytics consent.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <HeroImage
        breadcrumbs={[{ label: "Privacy Policy" }]}
        eyebrow="Legal & Compliance"
        title="Privacy Policy"
        description="Data governance, enquiry handling, cookie consent, and cross-border compliance standards for PBO Global Consults Ltd."
        imageSrc="/images/corporate/african-corporate-executive.jpg"
        imageAlt="Corporate governance and legal compliance review"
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
                  1. Data Controller & Contact
                </h2>
                <p className="type-body mt-3 text-[var(--text-muted)]">
                  {SITE_CONFIG.legalName} ({SITE_CONFIG.registrationNumber})
                  processes personal data submitted through this website for the
                  purpose of evaluating corporate advisory enquiries, scheduling
                  consultations, and maintaining service security. Enquiries
                  regarding privacy may be addressed to{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-[var(--navy-700)] underline underline-offset-4"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
              </section>

              <section>
                <h2 className="type-h3 text-[var(--navy-900)]">
                  2. Information Collected via Forms
                </h2>
                <p className="type-body mt-3 text-[var(--text-muted)]">
                  When you submit an enquiry or consultation request, we collect
                  your name, corporate email, telephone number, organisation
                  name, role, country, optional company size, selected advisory
                  practices, preferred scheduling details, and mandate summary.
                </p>
              </section>

              <section>
                <h2 className="type-h3 text-[var(--navy-900)]">
                  3. Cookie Consent & Analytics
                </h2>
                <p className="type-body mt-3 text-[var(--text-muted)]">
                  Optional analytics scripts (Google Analytics 4) remain
                  disabled unless you explicitly select &ldquo;Accept
                  Analytics&rdquo; on our cookie banner. Essential security and
                  preference storage operates strictly for site integrity and
                  consent memory.
                </p>
              </section>

              <section>
                <h2 className="type-h3 text-[var(--navy-900)]">
                  4. Data Retention & Cross-Border Transfers
                </h2>
                <p className="type-body mt-3 text-[var(--text-muted)]">
                  Enquiry records are retained only as long as necessary to
                  respond to your business request, establish or manage client
                  engagements, or satisfy statutory obligations across Nigeria,
                  the United Arab Emirates, and the United Kingdom.
                </p>
              </section>

              <section>
                <h2 className="type-h3 text-[var(--navy-900)]">
                  5. Your Rights
                </h2>
                <p className="type-body mt-3 text-[var(--text-muted)]">
                  Subject to applicable data protection legislation, you may
                  request access to, correction of, restriction of, or erasure
                  of your personal data by contacting{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-[var(--navy-700)] underline underline-offset-4"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
