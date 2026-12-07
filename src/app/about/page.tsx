import { Compass, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { ClientLogosSection } from "@/components/sections/ClientLogosSection";
import { CTABand } from "@/components/sections/CTABand";
import { HeroImage } from "@/components/sections/HeroImage";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { DownloadCard } from "@/components/ui/Cards";
import { Eyebrow, SectionHeader } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ABOUT_CONTENT, SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us | PBO Global Consults",
  description:
    "Learn about PBO Global Consults: our vision, mission, core values, advisory philosophy, and executive leadership structure across Abuja, Dubai, and London.",
};

export default function AboutPage() {
  return (
    <>
      <HeroImage
        breadcrumbs={[{ label: "About Us" }]}
        eyebrow={ABOUT_CONTENT.overview.eyebrow}
        title={ABOUT_CONTENT.overview.headline}
        description={ABOUT_CONTENT.overview.lead}
        imageSrc="/images/corporate/african-team-collaboration.jpg"
        imageAlt="PBO Global Consults executive leadership team"
        imagePosition="upper"
      />

      {/* FTI About Pattern: Image with framed credential badge + icon_box callouts */}
      <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal direction="left" className="lg:col-span-5">
              <div className="relative">
                <div className="relative aspect-[4/5] mx-auto rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)] overflow-hidden">
                  <Image
                    src="/images/corporate/african-ceo-navy.jpg"
                    alt="PBO Global Consults executive leadership"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-5 rounded-tl-[10px] rounded-br-[10px] border border-[var(--gold-500)]/60 bg-[var(--navy-950)] px-6 py-4 text-[var(--ivory-50)]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--gold-400)]">
                    Established Governance
                  </p>
                  <p className="font-display text-[22px] font-semibold mt-0.5">
                    {SITE_CONFIG.registrationNumber} · 3 Global Desks
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.1} className="lg:col-span-7 space-y-5">
              <Eyebrow>Our Advisory Heritage</Eyebrow>
              <h2 className="type-h2 text-[var(--navy-900)]">
                {SITE_CONFIG.positioning}
              </h2>
              {ABOUT_CONTENT.overview.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="type-body text-[var(--text-muted)] pbo-reading"
                >
                  {p}
                </p>
              ))}

              {/* FTI `icon_box_all` paired highlight boxes */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex items-start gap-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-tl-[10px] rounded-br-[10px] bg-[var(--navy-900)] text-[var(--gold-400)]">
                    <ShieldCheck className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="type-h4 text-[var(--navy-900)]">
                      Partner Accountability
                    </h3>
                    <p className="type-small mt-1 text-[var(--text-muted)]">
                      Direct senior partner execution with zero junior handoffs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-tl-[10px] rounded-br-[10px] bg-[var(--navy-900)] text-[var(--gold-400)]">
                    <Compass className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="type-h4 text-[var(--navy-900)]">
                      Tri-Regional Reach
                    </h3>
                    <p className="type-small mt-1 text-[var(--text-muted)]">
                      Integrated desks across Abuja, Dubai, and London.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PRD A-2: Vision & Mission on Navy, immediately followed by Core Values */}
      <section className="bg-[var(--navy-900)] text-[var(--ivory-50)] pbo-section">
        <div className="pbo-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <Reveal direction="left">
              <div className="h-full rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]/60 p-8 lg:p-10 transition-colors duration-500 hover:border-[var(--gold-500)]">
                <Eyebrow inverse>{ABOUT_CONTENT.vision.eyebrow}</Eyebrow>
                <h2 className="type-h2 mt-3 text-[var(--ivory-50)]">
                  Where we are leading institutions.
                </h2>
                <p className="type-body-lg mt-5 text-[var(--text-inverse-muted)]">
                  {ABOUT_CONTENT.vision.statement}
                </p>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.1}>
              <div className="h-full rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]/60 p-8 lg:p-10 transition-colors duration-500 hover:border-[var(--gold-500)]">
                <Eyebrow inverse>{ABOUT_CONTENT.mission.eyebrow}</Eyebrow>
                <h2 className="type-h2 mt-3 text-[var(--ivory-50)]">
                  How we deliver every mandate.
                </h2>
                <p className="type-body-lg mt-5 text-[var(--text-inverse-muted)]">
                  {ABOUT_CONTENT.mission.statement}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Core Values immediately following Vision & Mission */}
          <div className="mt-16 border-t border-[var(--border-inverse)] pt-14">
            <SectionHeader
              eyebrow="Our Core Values"
              title="Five principles governing every client engagement."
              inverse
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {ABOUT_CONTENT.coreValues.map((val, idx) => (
                <Reveal key={val.title} delay={idx * 0.07}>
                  <article className="h-full rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]/45 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                    <span className="font-mono text-[13px] text-[var(--gold-500)]">
                      {val.numeral}
                    </span>
                    <h3 className="type-h3 mt-3 text-[var(--ivory-50)]">
                      {val.title}
                    </h3>
                    <p className="type-small mt-3 text-[var(--text-inverse-muted)]">
                      {val.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRD A-3: Our Philosophy & Four Leadership Principles */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <Reveal direction="left" className="lg:col-span-4">
              <Eyebrow>{ABOUT_CONTENT.philosophy.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {ABOUT_CONTENT.philosophy.headline}
              </h2>
            </Reveal>
            <Reveal direction="right" delay={0.1} className="lg:col-span-8 space-y-5">
              {ABOUT_CONTENT.philosophy.body.map((p, idx) => (
                <p
                  key={idx}
                  className="type-body-lg text-[var(--ink-900)] pbo-reading"
                >
                  {p}
                </p>
              ))}
            </Reveal>
          </div>

          <div className="mt-14 border-t border-[var(--border)] pt-12">
            <Eyebrow>How We Operate</Eyebrow>
            <h3 className="type-h2 mt-2 text-[var(--navy-900)]">
              Four Non-Negotiable Leadership Principles
            </h3>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ABOUT_CONTENT.leadershipPrinciples.map((item, idx) => (
                <Reveal key={item.code} delay={idx * 0.08}>
                  <div className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                    <span className="font-mono text-[12px] text-[var(--gold-700)]">
                      PRINCIPLE {item.code}
                    </span>
                    <h4 className="type-h4 mt-3 text-[var(--navy-900)]">
                      {item.title}
                    </h4>
                    <p className="type-small mt-2.5 text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FTI `.team_box.style_one` Leadership Section */}
      <LeadershipSection />

      {/* Selected Client Portfolio */}
      <ClientLogosSection background="surface" />

      {/* Downloadable Company Profile */}
      <section className="bg-[var(--ivory-100)] py-16 border-t border-[var(--border)]">
        <div className="pbo-container">
          <Reveal>
            <DownloadCard
              title={SITE_CONFIG.companyProfile.title}
              description="Access an overview of our ten advisory practices, seven client sectors, and cross-border governance approach across Abuja, Dubai, and London."
              fileLabel="Download Company Profile"
              href={`/downloads/${SITE_CONFIG.companyProfile.fileName}`}
              isPlaceholder={SITE_CONFIG.companyProfile.isPlaceholder}
            />
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
