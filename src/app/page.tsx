import {
  ArrowRight,
  Briefcase,
  Building2,
  FileText,
  Globe,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroVideo from "@/components/sections/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ABOUT_CONTENT, SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
  description:
    "Strategic Clarity. Exceptional Solutions. Lasting Impact. International corporate consulting across strategy, finance, M&A, operations, analytics, and ESG in Abuja, Dubai, and London.",
};

const SITE_PILLARS = [
  {
    numeral: "01",
    icon: Briefcase,
    title: "Advisory Practices",
    summary:
      "Nine integrated disciplines across strategy, corporate finance, M&A, operations, analytics, digital systems, and ESG.",
    href: "/services",
    cta: "Explore Services",
  },
  {
    numeral: "02",
    icon: Building2,
    title: "Who We Serve",
    summary:
      "Dedicated counsel for governments, financial institutions, investors, multinationals, family enterprises, and high-growth firms.",
    href: "/who-we-serve",
    cta: "Client Sectors",
  },
  {
    numeral: "03",
    icon: FileText,
    title: "Impact & Research",
    summary:
      "Audited client transformation outcomes alongside executive white papers, market analyses, and quarterly outlooks.",
    href: "/case-studies",
    cta: "Case Studies",
    secondaryHref: "/insights",
    secondaryCta: "Insights",
  },
  {
    numeral: "04",
    icon: Globe,
    title: "Global Corridors",
    summary:
      "Direct senior partner desks connecting Abuja, Dubai, and London under strict bilateral NDA governance.",
    href: "/contact",
    cta: "Contact Desks",
    dark: true,
  },
];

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

      {/* 2. Redesigned Single Executive Overview & Gateway Section */}
      <section
        id="overview"
        className="bg-[var(--ivory-50)] pbo-section border-t border-[var(--border)]"
      >
        <div className="pbo-container">
          {/* Upper Asymmetric Editorial Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal direction="left" className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <Eyebrow>About The Firm</Eyebrow>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-600)]">
                  · {SITE_CONFIG.registrationNumber}
                </span>
              </div>

              <h2 className="type-h1 mt-4 text-[var(--navy-900)]">
                {SITE_CONFIG.positioning}
              </h2>

              <p className="type-body-lg mt-6 text-[var(--text-muted)] pbo-reading">
                {ABOUT_CONTENT.overview.lead}
              </p>

              {/* Architectural Key Figures Strip */}
              <div className="mt-9 grid grid-cols-3 gap-6 border-y border-[var(--border)] py-6 max-w-xl">
                <div>
                  <p className="font-mono text-[32px] lg:text-[40px] font-medium leading-none text-[var(--navy-900)]">
                    09
                  </p>
                  <p className="type-small mt-2 text-[var(--text-muted)]">
                    Advisory Practices
                  </p>
                </div>
                <div className="border-l border-[var(--border)] pl-6">
                  <p className="font-mono text-[32px] lg:text-[40px] font-medium leading-none text-[var(--navy-900)]">
                    07
                  </p>
                  <p className="type-small mt-2 text-[var(--text-muted)]">
                    Client Sectors
                  </p>
                </div>
                <div className="border-l border-[var(--border)] pl-6">
                  <p className="font-mono text-[32px] lg:text-[40px] font-medium leading-none text-[var(--gold-700)]">
                    03
                  </p>
                  <p className="type-small mt-2 text-[var(--text-muted)]">
                    Global Hubs
                  </p>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ButtonLink
                  href="/book-consultation"
                  variant="primary-dark"
                  size="lg"
                >
                  Book a Consultation
                </ButtonLink>
                <ButtonLink
                  href="/about"
                  variant="secondary"
                  size="lg"
                  withArrow
                >
                  Explore Our Firm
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
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--navy-950)]/85 via-[var(--navy-950)]/30 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 text-[var(--ivory-50)]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--gold-400)]">
                    Our Promise
                  </p>
                  <p className="font-display text-[22px] leading-[28px] font-medium mt-1">
                    {SITE_CONFIG.promise}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Lower Unified 4-Door Executive Gateway */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 border-t border-[var(--border)] pt-14">
            {SITE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isDark = Boolean(pillar.dark);
              return (
                <Reveal key={pillar.numeral} delay={idx * 0.07}>
                  <article
                    className={`group h-full flex flex-col justify-between rounded-[10px] border p-7 transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1.5 ${
                      isDark
                        ? "border-[var(--border-inverse)] bg-[var(--navy-900)] text-[var(--ivory-50)] hover:border-[var(--gold-500)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--navy-900)] hover:border-[var(--gold-500)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-tl-[10px] rounded-br-[10px] transition-all duration-500 group-hover:rounded-tl-none group-hover:rounded-br-none group-hover:rounded-tr-[10px] group-hover:rounded-bl-[10px] ${
                            isDark
                              ? "bg-[var(--gold-500)] text-[var(--navy-950)]"
                              : "bg-[var(--ivory-50)] border border-[var(--border)] text-[var(--gold-700)] group-hover:bg-[var(--navy-900)] group-hover:text-[var(--gold-400)]"
                          }`}
                        >
                          <Icon className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                        </div>
                        <span
                          className={`font-mono text-[12px] ${
                            isDark
                              ? "text-[var(--gold-400)]"
                              : "text-[var(--gold-700)]"
                          }`}
                        >
                          {pillar.numeral}
                        </span>
                      </div>

                      <h3
                        className={`type-h3 mt-6 ${
                          isDark
                            ? "text-[var(--ivory-50)]"
                            : "text-[var(--navy-900)]"
                        }`}
                      >
                        {pillar.title}
                      </h3>

                      <p
                        className={`type-small mt-3 ${
                          isDark
                            ? "text-[var(--text-inverse-muted)]"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        {pillar.summary}
                      </p>
                    </div>

                    <div
                      className={`mt-7 border-t pt-4 flex flex-wrap items-center gap-4 ${
                        isDark
                          ? "border-[var(--border-inverse)]"
                          : "border-[var(--border)]"
                      }`}
                    >
                      <Link
                        href={pillar.href}
                        className={`inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] border-b border-[var(--gold-500)] pb-0.5 ${
                          isDark
                            ? "text-[var(--ivory-50)] hover:text-[var(--gold-400)]"
                            : "text-[var(--navy-900)] hover:text-[var(--gold-700)]"
                        }`}
                      >
                        <span>{pillar.cta}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>

                      {pillar.secondaryHref && pillar.secondaryCta ? (
                        <Link
                          href={pillar.secondaryHref}
                          className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] border-b border-[var(--gold-500)] pb-0.5 text-[var(--navy-900)] hover:text-[var(--gold-700)]"
                        >
                          <span>{pillar.secondaryCta}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
