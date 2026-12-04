import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTABand } from "@/components/sections/CTABand";
import HeroVideo from "@/components/sections/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";
import {
  CaseStudyCard,
  InsightCard,
  ServiceCard,
} from "@/components/ui/Cards";
import { Eyebrow, SectionHeader } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CASE_STUDIES } from "@/content/case-studies";
import { INSIGHTS } from "@/content/insights";
import { SEGMENTS } from "@/content/segments";
import { SERVICES } from "@/content/services";
import { ABOUT_CONTENT, OFFICE_LOCATIONS, SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
  description:
    "Strategic Clarity. Exceptional Solutions. Lasting Impact. International corporate consulting across strategy, finance, M&A, operations, analytics, and ESG in Abuja, Dubai, and London.",
};

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/pbo-logo.png`,
    description: SITE_CONFIG.positioning,
    email: SITE_CONFIG.email,
    sameAs: [SITE_CONFIG.socials.linkedin, SITE_CONFIG.socials.instagram],
  };

  const featuredStudy = CASE_STUDIES[0];
  const latestInsights = INSIGHTS.slice(0, 2);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* 1. Full-Viewport Hero Video */}
      <HeroVideo />

      {/* 2. Concise Firm Introduction */}
      <section
        id="introduction"
        className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]"
      >
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <Eyebrow>{ABOUT_CONTENT.overview.eyebrow}</Eyebrow>
              <h2 className="type-h1 mt-4 text-[var(--navy-900)]">
                {ABOUT_CONTENT.overview.headline}
              </h2>
              <p className="type-body-lg mt-6 text-[var(--text-muted)] pbo-reading">
                {ABOUT_CONTENT.overview.lead}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <ButtonLink href="/about" variant="primary-dark" size="md">
                  About Our Firm
                </ButtonLink>
                <ButtonLink href="/who-we-serve" variant="link" withArrow>
                  Who we serve
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[4/5] w-full max-w-[460px] mx-auto rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)] overflow-hidden">
                <Image
                  src="/images/corporate/african-boardroom-report.jpg"
                  alt="PBO Global Consults executive reviewing strategic board report"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Nine Advisory Practices (3x3 Grid) */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <SectionHeader
            eyebrow="Advisory Capabilities"
            title="Nine integrated practices built for execution."
            align="split"
            action={
              <ButtonLink href="/services" variant="secondary" size="md">
                All Practices
              </ButtonLink>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Who We Serve & Three Global Corridors (Compact Navy Band) */}
      <section className="bg-[var(--navy-900)] text-[var(--ivory-50)] pbo-section">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Seven Segments Index */}
            <div className="lg:col-span-7">
              <Eyebrow inverse>Who We Serve</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--ivory-50)]">
                Counsel for seven institutional constituencies.
              </h2>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SEGMENTS.map((segment) => (
                  <Link
                    key={segment.slug}
                    href={`/who-we-serve#${segment.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]/50 px-5 py-4 transition-colors hover:border-[var(--gold-500)]"
                  >
                    <span className="text-[15px] font-medium text-[var(--ivory-50)]">
                      {segment.name}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[var(--gold-500)] transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* Three International Offices Teaser */}
            <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-inverse)] lg:pl-10 flex flex-col justify-between">
              <div>
                <Eyebrow inverse>International Presence</Eyebrow>
                <h2 className="type-h2 mt-3 text-[var(--ivory-50)]">
                  Abuja · Dubai · London
                </h2>
                <div className="mt-8 space-y-4">
                  {OFFICE_LOCATIONS.map((office) => (
                    <Link
                      key={office.id}
                      href="/contact#locations"
                      className="block rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]/50 p-5 transition-colors hover:border-[var(--gold-500)]"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-[24px] font-semibold text-[var(--ivory-50)]">
                          {office.city}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gold-400)]">
                          {office.regionLabel}
                        </span>
                      </div>
                      <p className="type-small mt-1 text-[var(--text-inverse-muted)]">
                        {office.phone}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Impact & Insights (3 Cards) */}
      <section className="bg-[var(--ivory-50)] pbo-section">
        <div className="pbo-container">
          <SectionHeader
            eyebrow="Impact & Perspectives"
            title="Selected work and executive thinking."
            align="split"
            action={
              <div className="flex items-center gap-6">
                <ButtonLink href="/case-studies" variant="link" withArrow>
                  Case Studies
                </ButtonLink>
                <ButtonLink href="/insights" variant="link" withArrow>
                  Insights
                </ButtonLink>
              </div>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CaseStudyCard study={featuredStudy} />
            {latestInsights.map((insight) => (
              <InsightCard key={insight.slug} insight={insight} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Final CTA Band */}
      <CTABand
        title="Complexity and Urgency. Simplified."
        description="Schedule a confidential briefing with our senior partners across Abuja, Dubai, and London."
      />
    </>
  );
}
