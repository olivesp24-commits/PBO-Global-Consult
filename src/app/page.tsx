import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClientLogosSection } from "@/components/sections/ClientLogosSection";
import HeroVideo from "@/components/sections/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CASE_STUDIES } from "@/content/case-studies";
import { INSIGHTS } from "@/content/insights";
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
    sameAs: [
      SITE_CONFIG.socials.linkedin,
      SITE_CONFIG.socials.tiktok,
      SITE_CONFIG.socials.instagram,
      SITE_CONFIG.socials.facebook,
      SITE_CONFIG.socials.x,
    ],
  };

  const leadInsight = INSIGHTS[0];
  const secondaryInsights = INSIGHTS.slice(1, 4);
  const featuredStudies = CASE_STUDIES.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* 1. Hero Section (Unchanged) */}
      <HeroVideo />

      {/* 2. Editorial Statement & Core Pillars (Deloitte "Connecting the dots" pattern) */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <Reveal direction="left" className="lg:col-span-7">
              <Eyebrow>{SITE_CONFIG.name}</Eyebrow>
              <h2 className="type-h1 mt-3 text-[var(--navy-900)]">
                {SITE_CONFIG.positioning}
              </h2>
              <p className="type-body-lg mt-5 text-[var(--text-muted)] pbo-reading">
                {ABOUT_CONTENT.overview.lead}
              </p>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-5">
              <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {[
                  {
                    label: "About Us",
                    sub: "Governance, values & senior leadership",
                    href: "/about",
                  },
                  {
                    label: "What We Do",
                    sub: "Ten integrated advisory practices",
                    href: "/services",
                  },
                  {
                    label: "Who We Serve",
                    sub: "Seven institutional & corporate sectors",
                    href: "/who-we-serve",
                  },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[var(--gold-700)]"
                  >
                    <div>
                      <p className="font-display text-[24px] leading-[30px] font-semibold text-[var(--navy-900)] group-hover:text-[var(--gold-700)] transition-colors">
                        {item.label}
                      </p>
                      <p className="type-small text-[var(--text-muted)]">
                        {item.sub}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-5 w-5 shrink-0 text-[var(--gold-700)] transition-transform duration-300 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Our Thinking: Asymmetric Editorial Grid (Deloitte "Our thinking / The latest" pattern) */}
      <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
              <div>
                <Eyebrow>Our Thinking</Eyebrow>
                <h2 className="type-h2 mt-2 text-[var(--navy-900)]">
                  The latest from PBO Global Consults
                </h2>
              </div>
              <ButtonLink href="/insights" variant="link" withArrow>
                Explore all insights
              </ButtonLink>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Featured Lead Perspective (Left 6 Columns) */}
            <Reveal direction="left" className="lg:col-span-6">
              <Link
                href={`/insights/${leadInsight.slug}`}
                className="group flex h-full flex-col rounded-[10px] overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1.5 hover:border-[var(--gold-500)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--navy-900)]">
                  <Image
                    src={leadInsight.imageSrc}
                    alt={leadInsight.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover object-[50%_20%] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[var(--navy-950)]/60 via-transparent to-transparent"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-8">
                  <div>
                    <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--gold-700)]">
                      <span>{leadInsight.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadInsight.readTime}</span>
                    </div>
                    <h3 className="type-h2 mt-3 text-[var(--navy-900)] group-hover:text-[var(--navy-700)] transition-colors">
                      {leadInsight.title}
                    </h3>
                    <p className="type-body mt-4 text-[var(--text-muted)]">
                      {leadInsight.excerpt}
                    </p>
                  </div>
                  <div className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--navy-900)]">
                    <span className="border-b border-[var(--gold-500)] pb-0.5">
                      Read perspective
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[var(--gold-700)] transition-transform duration-300 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>

            {/* Stacked Compact Editorial Cards (Right 6 Columns) */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              {secondaryInsights.map((item, idx) => (
                <Reveal key={item.slug} direction="right" delay={idx * 0.08}>
                  <Link
                    href={`/insights/${item.slug}`}
                    className="group grid grid-cols-1 sm:grid-cols-12 rounded-[10px] overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1 hover:border-[var(--gold-500)]"
                  >
                    <div className="relative aspect-[16/10] sm:aspect-auto sm:col-span-4 min-h-[150px] overflow-hidden bg-[var(--navy-900)]">
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 220px"
                        className="object-cover object-[50%_20%] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                      />
                    </div>
                    <div className="sm:col-span-8 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--gold-700)]">
                          <span>{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.readTime}</span>
                        </div>
                        <h3 className="type-h4 mt-2 text-[var(--navy-900)] group-hover:text-[var(--gold-700)] transition-colors">
                          {item.title}
                        </h3>
                        <p className="type-small mt-2 text-[var(--text-muted)] line-clamp-2">
                          {item.excerpt}
                        </p>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Work: Dark Navy Case Impact Band (Deloitte "Our work" pattern) */}
      <section className="bg-[var(--navy-950)] text-[var(--ivory-50)] pbo-section">
        <div className="pbo-container">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
              <div>
                <Eyebrow inverse>Our Work</Eyebrow>
                <h2 className="type-h2 mt-2 text-[var(--ivory-50)]">
                  Measurable impact across high-stakes mandates
                </h2>
              </div>
              <ButtonLink href="/case-studies" variant="link-inverse" withArrow>
                View all case studies
              </ButtonLink>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredStudies.map((study, idx) => (
              <Reveal key={study.slug} delay={idx * 0.08}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group flex h-full flex-col rounded-[10px] overflow-hidden border border-[var(--border-inverse)] bg-[var(--navy-900)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1.5 hover:border-[var(--gold-500)]"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-[var(--navy-950)]">
                    <Image
                      src={study.imageSrc}
                      alt={study.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover object-[50%_20%] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[var(--navy-900)] via-transparent to-transparent"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gold-400)]">
                        {study.sector}
                      </p>
                      <h3 className="type-h3 mt-2.5 text-[var(--ivory-50)] group-hover:text-[var(--gold-400)] transition-colors">
                        {study.title}
                      </h3>
                      <p className="type-small mt-3 text-[var(--text-inverse-muted)] line-clamp-3">
                        {study.summary}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[var(--border-inverse)] inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--ivory-50)]">
                      <span>Read the full story</span>
                      <ArrowRight
                        className="h-4 w-4 text-[var(--gold-500)] transition-transform duration-300 group-hover:translate-x-1.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client Organisations Showcase */}
      <ClientLogosSection background="surface" />

      {/* 5. Global Desks & Consultation Callout (Deloitte closing light split before Footer) */}
      <section className="bg-[var(--ivory-100)] pbo-section border-t border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal direction="left" className="lg:col-span-7">
              <Eyebrow>Global Corridors</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                Partner with PBO across Abuja, Dubai, and London.
              </h2>
              <p className="type-body mt-4 text-[var(--text-muted)] pbo-reading">
                {SITE_CONFIG.promise} Schedule a confidential briefing with our
                managing directors or reach our regional desks directly.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink
                  href="/book-consultation"
                  variant="primary-dark"
                  size="lg"
                >
                  Book a Consultation
                </ButtonLink>
                <ButtonLink
                  href="/contact"
                  variant="secondary"
                  size="lg"
                  withArrow
                >
                  Contact Our Offices
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-5">
              <div className="grid grid-cols-1 gap-3">
                {OFFICE_LOCATIONS.map((office) => (
                  <Link
                    key={office.id}
                    href="/contact#locations"
                    className="group flex items-center justify-between gap-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-6 py-4 transition-all duration-300 hover:border-[var(--gold-500)] hover:translate-x-1"
                  >
                    <div>
                      <p className="font-display text-[22px] font-semibold text-[var(--navy-900)]">
                        {office.city}, {office.country}
                      </p>
                      <p className="type-small text-[var(--text-muted)]">
                        {office.regionLabel}
                      </p>
                    </div>
                    <span className="font-mono text-[12px] text-[var(--gold-700)] shrink-0">
                      {office.phone}
                    </span>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
