import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { MARKETING_BRAND_GROWTH_CONTENT } from "@/content/marketing-brand-growth";

export function MarketingBrandGrowthContent() {
  const {
    overview,
    servicesSection,
    challenges,
    approach,
    outcomes,
    whoWeServe,
    perspective,
  } = MARKETING_BRAND_GROWTH_CONTENT;

  return (
    <>
      {/* 1. Overview */}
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
              {overview.paragraphs.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={
                    idx === 0
                      ? "type-body-lg text-[var(--navy-900)] font-medium pbo-reading"
                      : "type-body text-[var(--ink-600)] pbo-reading"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Expanded Marketing & Brand Growth Services (Image 2) */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <Eyebrow>{servicesSection.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {servicesSection.headline}
              </h2>
              <p className="type-body-lg mt-5 text-[var(--text-muted)] pbo-reading">
                {servicesSection.intro}
              </p>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)]">
                <Image
                  src={servicesSection.imageSrc}
                  alt={servicesSection.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {servicesSection.items.map((item, idx) => (
              <Reveal key={item.numeral} delay={(idx % 4) * 0.06}>
                <article className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[12px] font-semibold tracking-widest text-[var(--gold-700)]">
                      {item.numeral}
                    </span>
                  </div>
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

      {/* 3. Business Challenges We Address */}
      <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal direction="left" className="lg:col-span-5">
              <Eyebrow>{challenges.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {challenges.headline}
              </h2>
              <p className="type-body mt-5 text-[var(--text-muted)] pbo-reading">
                {challenges.intro}
              </p>
              <div className="mt-8 rounded-[10px] border border-[var(--gold-500)]/40 bg-[var(--surface)] p-6">
                <p className="type-body font-medium text-[var(--navy-900)]">
                  {challenges.closing}
                </p>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-7">
              <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-8">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-700)]">
                  {challenges.leadIn}
                </p>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {challenges.items.map((item) => (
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

      {/* 4. Our Approach */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <Reveal>
            <div className="max-w-3xl">
              <Eyebrow>{approach.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {approach.headline}
              </h2>
              <p className="type-body-lg mt-4 text-[var(--text-muted)] pbo-reading">
                {approach.intro}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {approach.steps.map((step, idx) => (
              <Reveal key={step.phase} delay={idx * 0.08}>
                <div className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <span className="font-mono text-[12px] font-semibold text-[var(--gold-700)]">
                    STAGE {step.phase}
                  </span>
                  <h3 className="type-h4 mt-2 text-[var(--navy-900)]">
                    {step.title}
                  </h3>
                  <p className="type-small mt-3 text-[var(--text-muted)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Value We Deliver — Strengthened Outcomes Section (Image 3) */}
      <section className="bg-[var(--navy-900)] text-[var(--ivory-50)] pbo-section border-b border-[var(--border-inverse)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <Eyebrow inverse>{outcomes.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--ivory-50)]">
                {outcomes.headline}
              </h2>
              <p className="type-body-lg mt-5 text-[var(--text-inverse-muted)] pbo-reading">
                {outcomes.intro}
              </p>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]">
                <Image
                  src={outcomes.imageSrc}
                  alt={outcomes.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {outcomes.items.map((item, idx) => (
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
              <p className="mt-6 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-700)]">
                {whoWeServe.leadIn}
              </p>
            </div>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whoWeServe.segments.map((segment, idx) => (
              <Reveal key={segment} delay={(idx % 4) * 0.06}>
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

      {/* 7. Our Strategic Perspective (Replaces unrelated evidence — Image 4) */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="relative aspect-square max-w-[520px] mx-auto w-full overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)]">
                <Image
                  src={perspective.imageSrc}
                  alt={perspective.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover object-[50%_15%]"
                />
              </div>
            </Reveal>

            <Reveal
              direction="right"
              delay={0.08}
              className="lg:col-span-6 space-y-5"
            >
              <Eyebrow>{perspective.eyebrow}</Eyebrow>
              <h2 className="type-h2 text-[var(--navy-900)]">
                {perspective.headline}
              </h2>
              {perspective.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="type-body text-[var(--text-muted)] pbo-reading"
                >
                  {paragraph}
                </p>
              ))}
              <div className="pt-2 flex flex-wrap gap-4">
                <ButtonLink
                  href="/book-consultation?service=marketing-and-brand-growth"
                  variant="primary"
                  withArrow
                >
                  Schedule Strategy Session
                </ButtonLink>
                <ButtonLink
                  href="/insights/institutional-trust-in-high-growth-markets"
                  variant="secondary"
                  withArrow
                >
                  Read Brand Trust Brief
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
