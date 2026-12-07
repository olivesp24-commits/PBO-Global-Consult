import { CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BusinessAnalyticsContent } from "@/components/sections/BusinessAnalyticsContent";
import { BusinessRegistrationContent } from "@/components/sections/BusinessRegistrationContent";
import { BusinessStrategyContent } from "@/components/sections/BusinessStrategyContent";
import { CommercialRealEstateContent } from "@/components/sections/CommercialRealEstateContent";
import { CorporateFinanceContent } from "@/components/sections/CorporateFinanceContent";
import { CTABand } from "@/components/sections/CTABand";
import { HeroImage } from "@/components/sections/HeroImage";
import { MarketingBrandGrowthContent } from "@/components/sections/MarketingBrandGrowthContent";
import { OperationsManagementContent } from "@/components/sections/OperationsManagementContent";
import { OrganisationalTransformationContent } from "@/components/sections/OrganisationalTransformationContent";
import { SolarEnergyContent } from "@/components/sections/SolarEnergyContent";
import { TechnologyDigitalContent } from "@/components/sections/TechnologyDigitalContent";
import { ButtonLink } from "@/components/ui/Button";
import { CaseStudyCard, InsightCard } from "@/components/ui/Cards";
import { Eyebrow, SectionHeader } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CASE_STUDIES } from "@/content/case-studies";
import { INSIGHTS } from "@/content/insights";
import { getServiceBySlug, SERVICES } from "@/content/services";
import { SITE_CONFIG } from "@/content/site";

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seo.title,
    description: service.seo.description,
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedStudies = CASE_STUDIES.filter((cs) =>
    service.relatedCaseStudySlugs.includes(cs.slug)
  );
  const relatedInsights = INSIGHTS.filter((ins) =>
    service.relatedInsightSlugs.includes(ins.slug)
  );

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.overview,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    areaServed: ["Nigeria", "United Arab Emirates", "United Kingdom"],
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${SITE_CONFIG.url}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${SITE_CONFIG.url}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceJsonLd, breadcrumbJsonLd]),
        }}
      />

      <HeroImage
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        title={service.title}
        description={service.shortSummary}
        imageSrc={service.heroImageSrc}
        imageAlt={`${service.title} advisory practice`}
        imagePosition={
          service.slug === "business-strategy" ||
          service.slug === "marketing-and-brand-growth" ||
          service.slug === "operations-management" ||
          service.slug === "technology-and-digital-innovation" ||
          service.slug === "organisational-transformation" ||
          service.slug === "business-analytics" ||
          service.slug === "corporate-finance" ||
          service.slug === "business-registration-and-corporate-affairs" ||
          service.slug === "commercial-real-estate-and-capital" ||
          service.slug === "solar-energy"
            ? "center"
            : "upper"
        }
      />

      {service.slug === "business-strategy" ? (
        <BusinessStrategyContent
          relatedStudies={relatedStudies}
          relatedInsights={relatedInsights}
        />
      ) : service.slug === "marketing-and-brand-growth" ? (
        <MarketingBrandGrowthContent />
      ) : service.slug === "operations-management" ? (
        <OperationsManagementContent
          relatedStudies={relatedStudies}
          relatedInsights={relatedInsights}
        />
      ) : service.slug === "technology-and-digital-innovation" ? (
        <TechnologyDigitalContent
          relatedStudies={relatedStudies}
          relatedInsights={relatedInsights}
        />
      ) : service.slug === "organisational-transformation" ? (
        <OrganisationalTransformationContent
          relatedStudies={relatedStudies}
          relatedInsights={relatedInsights}
        />
      ) : service.slug === "business-analytics" ? (
        <BusinessAnalyticsContent
          relatedStudies={relatedStudies}
          relatedInsights={relatedInsights}
        />
      ) : service.slug === "corporate-finance" ? (
        <CorporateFinanceContent
          relatedStudies={relatedStudies}
          relatedInsights={relatedInsights}
        />
      ) : service.slug === "business-registration-and-corporate-affairs" ? (
        <BusinessRegistrationContent />
      ) : service.slug === "commercial-real-estate-and-capital" ? (
        <CommercialRealEstateContent />
      ) : service.slug === "solar-energy" ? (
        <SolarEnergyContent
          relatedStudies={relatedStudies}
          relatedInsights={relatedInsights}
        />
      ) : (
        <>
          {/* Main Service Narrative */}
          <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="max-w-5xl mx-auto space-y-12">
              <Reveal>
                <div className="relative aspect-[16/9] mx-auto rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)] overflow-hidden">
                  <Image
                    src={service.heroImageSrc}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className="object-cover object-center"
                  />
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <Eyebrow>Practice Overview</Eyebrow>
                <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                  Strategic depth tailored to high-consequence mandates.
                </h2>
                <p className="type-body-lg mt-5 text-[var(--ink-900)] pbo-reading">
                  {service.overview}
                </p>
              </Reveal>

              {/* What We Offer (`icon_box` style grid) */}
              <Reveal delay={0.08}>
                <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-8">
                  <Eyebrow>What We Offer</Eyebrow>
                  <h3 className="type-h3 mt-2 text-[var(--navy-900)]">
                    Core Deliverables & Capabilities
                  </h3>
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.offerings.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-4 transition-colors hover:border-[var(--gold-500)]"
                      >
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-[var(--gold-700)] mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-[15px] text-[var(--ink-900)]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Problems Solved & Client Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Reveal direction="left">
                  <div className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-8">
                    <Eyebrow>Problems We Solve</Eyebrow>
                    <h3 className="type-h3 mt-2 text-[var(--navy-900)]">
                      Where complexity slows execution
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {service.problemsSolved.map((problem) => (
                        <li
                          key={problem}
                          className="type-small flex items-start gap-2.5 text-[var(--text-muted)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--navy-900)]"
                          />
                          <span>{problem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal direction="right" delay={0.08}>
                  <div className="h-full rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-900)] text-[var(--ivory-50)] p-8">
                    <Eyebrow inverse>Client Benefits</Eyebrow>
                    <h3 className="type-h3 mt-2 text-[var(--ivory-50)]">
                      Outcomes our engagements target
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="type-small flex items-start gap-2.5 text-[var(--text-inverse-muted)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--gold-500)]"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>

              {/* 4-Phase Process */}
              <Reveal>
                <div className="border-t border-[var(--border)] pt-10">
                  <Eyebrow>Typical Approach</Eyebrow>
                  <h3 className="type-h2 mt-2 text-[var(--navy-900)]">
                    Four-stage advisory and execution process.
                  </h3>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {service.process.map((step) => (
                      <div
                        key={step.phase}
                        className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]"
                      >
                        <span className="font-mono text-[12px] font-semibold text-[var(--gold-700)]">
                          PHASE {step.phase}
                        </span>
                        <h4 className="type-h4 mt-2 text-[var(--navy-900)]">
                          {step.title}
                        </h4>
                        <p className="type-small mt-2 text-[var(--text-muted)]">
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
          </div>
        </div>
      </section>

      {/* Related Case Studies & Insights */}
      {relatedStudies.length > 0 || relatedInsights.length > 0 ? (
        <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
          <div className="pbo-container">
            <SectionHeader
              eyebrow="Related Evidence & Thinking"
              title="Relevant case frameworks and publications."
              align="split"
              action={
                <ButtonLink href="/services" variant="link" withArrow>
                  All ten practices
                </ButtonLink>
              }
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedStudies.map((study, idx) => (
                <Reveal key={study.slug} delay={idx * 0.08}>
                  <CaseStudyCard study={study} />
                </Reveal>
              ))}
              {relatedInsights.map((insight, idx) => (
                <Reveal key={insight.slug} delay={(idx + 1) * 0.08}>
                  <InsightCard insight={insight} />
                </Reveal>
              ))}
            </div>
          </div>
          </section>
        ) : null}
        </>
      )}

      {service.slug !== "solar-energy" &&
      service.slug !== "business-registration-and-corporate-affairs" ? (
        <CTABand
          title={`Discuss ${service.title} with a Senior Partner.`}
          primaryLabel={`Request ${service.title} Consultation`}
          primaryHref={`/book-consultation?service=${service.slug}`}
          secondaryHref={`/contact?service=${service.slug}#enquiry-form`}
        />
      ) : null}
    </>
  );
}
