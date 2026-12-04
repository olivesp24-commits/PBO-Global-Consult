import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroVideo from "@/components/sections/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* 1. Full-Viewport Hero Section */}
      <HeroVideo />

      {/* 2. Single Consolidated Executive Overview Section */}
      <section
        id="overview"
        className="bg-[var(--ivory-50)] pbo-section border-t border-[var(--border)]"
      >
        <div className="pbo-container space-y-16">
          {/* Top Split: Firm Positioning + Framed Editorial Portrait */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal direction="left" className="lg:col-span-7">
              <Eyebrow>{ABOUT_CONTENT.overview.eyebrow}</Eyebrow>
              <h2 className="type-h1 mt-4 text-[var(--navy-900)]">
                {SITE_CONFIG.positioning}
              </h2>
              <p className="type-body-lg mt-6 text-[var(--ink-900)] pbo-reading">
                {ABOUT_CONTENT.overview.lead}
              </p>
              <p className="type-body mt-4 text-[var(--text-muted)] pbo-reading">
                {ABOUT_CONTENT.philosophy.headline} Operating across Abuja,
                Dubai, and London, our senior partners unite nine core advisory
                practices, seven institutional sectors, verified case impact, and
                executive research under one disciplined roof.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <ButtonLink href="/book-consultation" variant="primary-dark" size="md">
                  Book a Consultation
                </ButtonLink>
                <ButtonLink href="/about" variant="secondary" size="md" withArrow>
                  About Our Firm
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.1} className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-[440px] mx-auto rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)] overflow-hidden">
                <Image
                  src="/images/corporate/african-boardroom-report.jpg"
                  alt="PBO Global Consults executive reviewing strategic board report"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>
          </div>

          {/* Bottom Unified 3-Pillar Directory: Practices · Sectors & Evidence · Global Desks */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 border-t border-[var(--border)] pt-14">
            {/* Pillar 1: Nine Advisory Practices */}
            <Reveal delay={0.05}>
              <div className="h-full flex flex-col justify-between rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-500 hover:border-[var(--gold-500)]">
                <div>
                  <Eyebrow>01 · Nine Practices</Eyebrow>
                  <h3 className="type-h3 mt-2 text-[var(--navy-900)]">
                    Advisory Capabilities
                  </h3>
                  <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-4">
                    {SERVICES.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="group flex items-center justify-between text-[14px] font-medium text-[var(--ink-900)] hover:text-[var(--gold-700)] transition-colors py-0.5"
                        >
                          <span>
                            <span className="font-mono text-[11px] text-[var(--gold-700)] mr-2">
                              {service.numeral}
                            </span>
                            {service.title}
                          </span>
                          <ArrowRight
                            className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 text-[var(--gold-700)]"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[var(--border)] pt-4">
                  <ButtonLink href="/services" variant="link" withArrow>
                    Explore all 9 services
                  </ButtonLink>
                </div>
              </div>
            </Reveal>

            {/* Pillar 2: Who We Serve, Case Studies & Insights */}
            <Reveal delay={0.12}>
              <div className="h-full flex flex-col justify-between rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-500 hover:border-[var(--gold-500)]">
                <div>
                  <Eyebrow>02 · Sectors & Evidence</Eyebrow>
                  <h3 className="type-h3 mt-2 text-[var(--navy-900)]">
                    Who We Serve & Impact
                  </h3>
                  <p className="type-small mt-3 text-[var(--text-muted)]">
                    Tailored counsel across seven institutional constituencies:
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-4">
                    {SEGMENTS.map((seg) => (
                      <li key={seg.slug}>
                        <Link
                          href={`/who-we-serve#${seg.slug}`}
                          className="block text-[14px] font-medium text-[var(--ink-900)] hover:text-[var(--gold-700)] transition-colors py-0.5"
                        >
                          {seg.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[var(--border)] pt-4 flex flex-wrap items-center gap-5">
                  <ButtonLink href="/case-studies" variant="link" withArrow>
                    Case Studies
                  </ButtonLink>
                  <ButtonLink href="/insights" variant="link" withArrow>
                    Insights
                  </ButtonLink>
                </div>
              </div>
            </Reveal>

            {/* Pillar 3: International Presence & Direct Engagement */}
            <Reveal delay={0.18}>
              <div className="h-full flex flex-col justify-between rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-900)] p-7 text-[var(--ivory-50)]">
                <div>
                  <Eyebrow inverse>03 · Global Corridors</Eyebrow>
                  <h3 className="type-h3 mt-2 text-[var(--ivory-50)]">
                    Abuja, Dubai & London
                  </h3>
                  <p className="type-small mt-3 text-[var(--text-inverse-muted)]">
                    Direct managing partner oversight across West Africa, MENA,
                    and the United Kingdom under strict NDA governance.
                  </p>
                  <ul className="mt-5 space-y-3.5 border-t border-[var(--border-inverse)] pt-4">
                    {OFFICE_LOCATIONS.map((office) => (
                      <li key={office.id}>
                        <p className="font-semibold text-[14px] text-[var(--ivory-50)]">
                          {office.city}, {office.country}
                        </p>
                        <p className="font-mono text-[12px] text-[var(--gold-400)]">
                          {office.phone}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[var(--border-inverse)] pt-4 flex flex-wrap items-center gap-5">
                  <ButtonLink href="/contact" variant="link-inverse" withArrow>
                    Contact & Maps
                  </ButtonLink>
                  <ButtonLink
                    href="/book-consultation"
                    variant="link-inverse"
                    withArrow
                  >
                    Book Session
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
