import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { CaseStudyCard, InsightCard } from "@/components/ui/Cards";
import { Eyebrow, SectionHeader } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { SOLAR_ENERGY_CONTENT } from "@/content/solar-energy";
import type { CaseStudyItem, InsightItem } from "@/content/types";

export function SolarEnergyContent({
  relatedStudies,
  relatedInsights,
}: {
  relatedStudies: CaseStudyItem[];
  relatedInsights: InsightItem[];
}) {
  const {
    overview,
    whatWeOffer,
    problemsSolved,
    clientBenefits,
    approach,
    whoWeServe,
    relatedEvidence,
    engageCta,
  } = SOLAR_ENERGY_CONTENT;

  return (
    <>
      {/* 1. Practice Overview */}
      <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal direction="left" className="lg:col-span-5">
              <Eyebrow>{overview.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {overview.headline}
              </h2>
              <div
                aria-hidden="true"
                className="mt-6 h-[2px] w-16 bg-[var(--gold-500)]"
              />
            </Reveal>

            <Reveal
              direction="right"
              delay={0.08}
              className="lg:col-span-7 space-y-5"
            >
              <p className="type-body-lg text-[var(--navy-900)] font-medium pbo-reading">
                {overview.lead}
              </p>
              {overview.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="type-body text-[var(--ink-600)] pbo-reading"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Commercial Solutions & Core Solar Energy Services (Image 2) */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <Eyebrow>{whatWeOffer.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {whatWeOffer.headline}
              </h2>
              <p className="type-body-lg mt-5 text-[var(--text-muted)] pbo-reading">
                {whatWeOffer.intro}
              </p>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)]">
                <Image
                  src={whatWeOffer.imageSrc}
                  alt={whatWeOffer.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {whatWeOffer.items.map((item, idx) => (
              <Reveal key={item.numeral} delay={(idx % 4) * 0.06}>
                <article className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <span className="font-mono text-[12px] font-semibold tracking-widest text-[var(--gold-700)]">
                    {item.numeral}
                  </span>
                  <h3 className="type-h4 mt-3 text-[var(--navy-900)]">
                    {item.title}
                  </h3>
                  <p className="type-small mt-3 text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Problems We Solve */}
      <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal direction="left" className="lg:col-span-5">
              <Eyebrow>{problemsSolved.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {problemsSolved.headline}
              </h2>
              <p className="type-body mt-5 text-[var(--text-muted)] pbo-reading">
                {problemsSolved.intro}
              </p>
              <div className="mt-8 rounded-[10px] border border-[var(--gold-500)]/40 bg-[var(--surface)] p-6">
                <p className="type-body font-medium text-[var(--navy-900)]">
                  {problemsSolved.closing}
                </p>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-7">
              <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-8">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-700)]">
                  {problemsSolved.leadIn}
                </p>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {problemsSolved.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-4"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--gold-700)]"
                      />
                      <span className="type-small text-[var(--ink-900)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Energy Storage & Client Benefits (Image 3) */}
      <section className="bg-[var(--navy-900)] text-[var(--ivory-50)] pbo-section border-b border-[var(--border-inverse)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <Eyebrow inverse>{clientBenefits.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--ivory-50)]">
                {clientBenefits.headline}
              </h2>
              <p className="type-body-lg mt-5 text-[var(--text-inverse-muted)] pbo-reading">
                {clientBenefits.intro}
              </p>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]">
                <Image
                  src={clientBenefits.imageSrc}
                  alt={clientBenefits.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clientBenefits.items.map((item, idx) => (
              <Reveal key={item.title} delay={(idx % 3) * 0.08}>
                <div className="h-full rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-[var(--gold-400)] mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="type-h4 text-[var(--ivory-50)]">
                        {item.title}
                      </h3>
                      <p className="type-small mt-2.5 text-[var(--text-inverse-muted)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Project Development & Four-Stage Approach (Image 4) */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <Eyebrow>{approach.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {approach.headline}
              </h2>
              <p className="type-body-lg mt-5 text-[var(--text-muted)] pbo-reading">
                {approach.intro}
              </p>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)]">
                <Image
                  src={approach.imageSrc}
                  alt={approach.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {approach.steps.map((step, idx) => (
              <Reveal key={step.phase} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <div>
                    <span className="font-mono text-[12px] font-semibold text-[var(--gold-700)]">
                      PHASE {step.phase}
                    </span>
                    <h3 className="type-h4 mt-2 text-[var(--navy-900)]">
                      {step.title}
                    </h3>
                    <p className="type-small mt-3 text-[var(--text-muted)] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[var(--border)] pt-4">
                    <p className="type-small text-[var(--ink-900)]">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--gold-700)]">
                        Key Focus:{" "}
                      </span>
                      {step.keyFocus}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Who We Serve */}
      <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <Reveal>
            <div className="max-w-3xl">
              <Eyebrow>{whoWeServe.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {whoWeServe.headline}
              </h2>
              <p className="type-body-lg mt-4 text-[var(--text-muted)] pbo-reading">
                {whoWeServe.intro}
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {whoWeServe.segments.map((segment, idx) => (
              <Reveal key={segment} delay={(idx % 5) * 0.05}>
                <div className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <span className="font-mono text-[12px] font-semibold text-[var(--gold-700)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="type-small mt-3 font-medium text-[var(--navy-900)] leading-relaxed">
                    {segment}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Related Evidence & Thinking */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <SectionHeader
            eyebrow={relatedEvidence.eyebrow}
            title={relatedEvidence.headline}
            description={relatedEvidence.description}
            align="split"
            action={
              <ButtonLink href="/services" variant="link" withArrow>
                All ten practices
              </ButtonLink>
            }
          />

          {relatedStudies.length > 0 || relatedInsights.length > 0 ? (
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
          ) : null}
        </div>
      </section>

      {/* 8. Engage PBO Global Consults */}
      <section className="bg-[var(--navy-950)] text-[var(--ivory-50)] py-20 lg:py-24">
        <div className="pbo-container">
          <div className="max-w-3xl">
            <Eyebrow inverse>{engageCta.eyebrow}</Eyebrow>
            <h2 className="type-h1 mt-3 text-[var(--ivory-50)]">
              {engageCta.title}
            </h2>
            <div className="mt-6 space-y-4">
              {engageCta.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="type-body-lg text-[var(--text-inverse-muted)] pbo-reading"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="mt-6 font-mono text-[13px] font-medium text-[var(--gold-400)]">
              {engageCta.deskNote}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <ButtonLink
                href="/book-consultation?service=solar-energy"
                variant="primary"
                size="lg"
                withArrow
              >
                {engageCta.primaryLabel}
              </ButtonLink>
              <ButtonLink
                href="/contact?service=solar-energy#enquiry-form"
                variant="secondary-inverse"
                size="lg"
              >
                {engageCta.secondaryLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
