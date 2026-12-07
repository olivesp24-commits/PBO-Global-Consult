import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { BUSINESS_REGISTRATION_CONTENT } from "@/content/business-registration";

export function BusinessRegistrationContent() {
  const {
    introBanner,
    practiceOverview,
    whatWeOffer,
    problemsSolved,
    clientBenefits,
    approach,
    whoWeServe,
    perspective,
    regulatoryNote,
    engageCta,
  } = BUSINESS_REGISTRATION_CONTENT;

  return (
    <>
      {/* 1. Intro & Practice Overview */}
      <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="mb-14 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-4">
                {introBanner.paragraphs.map((paragraph, idx) => (
                  <p
                    key={paragraph}
                    className={
                      idx === 0
                        ? "type-body-lg font-medium text-[var(--navy-900)] pbo-reading"
                        : "type-body text-[var(--ink-600)] pbo-reading"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="lg:col-span-4 rounded-[10px] border border-[var(--gold-500)]/40 bg-[var(--navy-900)] p-6 text-[var(--ivory-50)]">
                <Eyebrow inverse>Advisory Commitment</Eyebrow>
                <p className="type-h3 mt-2 text-[var(--gold-400)]">
                  {introBanner.motto}
                </p>
                <div className="mt-5">
                  <ButtonLink
                    href="/book-consultation?service=business-registration-and-corporate-affairs"
                    variant="primary"
                    size="md"
                    className="w-full"
                    withArrow
                  >
                    Request Consultation
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal direction="left" className="lg:col-span-5">
              <Eyebrow>{practiceOverview.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {practiceOverview.headline}
              </h2>
              <div
                aria-hidden="true"
                className="mt-6 h-[2px] w-16 bg-[var(--gold-500)]"
              />
            </Reveal>

            <Reveal
              direction="right"
              delay={0.08}
              className="lg:col-span-7 space-y-4"
            >
              {practiceOverview.paragraphs.map((paragraph) => (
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

      {/* 2. What We Offer — Company Incorporation & Documentation (Image 2) */}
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

              <div className="mt-6 flex flex-wrap gap-2">
                {whatWeOffer.groups.map((group) => (
                  <a
                    key={group.code}
                    href={`#${group.anchorId}`}
                    className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--ivory-50)] px-3.5 py-2 text-[12px] font-medium text-[var(--navy-900)] transition-colors hover:border-[var(--gold-500)]"
                  >
                    <span className="font-mono font-semibold text-[var(--gold-700)]">
                      {group.code}
                    </span>
                    <span>{group.title}</span>
                  </a>
                ))}
              </div>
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

          <div className="mt-14 space-y-14">
            {whatWeOffer.groups.map((group) => (
              <div
                key={group.code}
                id={group.anchorId}
                className="scroll-mt-28 border-t border-[var(--border)] pt-10"
              >
                <div className="mb-6 flex items-baseline gap-3">
                  <span className="font-mono text-[13px] font-semibold tracking-widest text-[var(--gold-700)]">
                    SECTION {group.code}
                  </span>
                  <h3 className="type-h3 text-[var(--navy-900)]">
                    {group.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {group.items.map((item) => (
                    <article
                      key={item.numeral}
                      className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--gold-500)]"
                    >
                      <span className="font-mono text-[12px] font-semibold text-[var(--gold-700)]">
                        {item.numeral}
                      </span>
                      <h4 className="type-h4 mt-2 text-[var(--navy-900)]">
                        {item.title}
                      </h4>
                      <p className="type-small mt-2.5 text-[var(--text-muted)] leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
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
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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

      {/* 4. Client Benefits — Corporate Affairs & Compliance (Image 3) */}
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

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {clientBenefits.items.map((item, idx) => (
              <Reveal key={item.title} delay={(idx % 4) * 0.06}>
                <div className="h-full rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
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

      {/* 5. Five-Stage Approach */}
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

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {approach.phases.map((step, idx) => (
              <Reveal
                key={step.phase}
                delay={(idx % 2) * 0.08}
                className={idx === 4 ? "md:col-span-2" : undefined}
              >
                <div className="flex h-full flex-col justify-between rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <div>
                    <span className="font-mono text-[12px] font-semibold text-[var(--gold-700)]">
                      PHASE {step.phase}
                    </span>
                    <h3 className="type-h4 mt-2 text-[var(--navy-900)]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[14px] font-semibold text-[var(--gold-700)]">
                      {step.subtitle}
                    </p>
                    <p className="type-small mt-3 text-[var(--text-muted)] leading-relaxed">
                      {step.description}
                    </p>

                    <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--navy-900)]">
                      Key activities
                    </p>
                    <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {step.activities.map((activity) => (
                        <li
                          key={activity}
                          className="type-small flex items-start gap-2 text-[var(--ink-600)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--gold-700)]"
                          />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-[var(--border)] pt-4">
                    <p className="type-small text-[var(--ink-900)]">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--gold-700)]">
                        Outcome:{" "}
                      </span>
                      {step.outcome}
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

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whoWeServe.segments.map((segment, idx) => (
              <Reveal key={segment.title} delay={(idx % 3) * 0.06}>
                <div className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <span className="font-mono text-[12px] font-semibold text-[var(--gold-700)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="type-h4 mt-2 text-[var(--navy-900)]">
                    {segment.title}
                  </h3>
                  <p className="type-small mt-3 text-[var(--text-muted)] leading-relaxed">
                    {segment.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Our Perspective & Regulatory Note — Corporate Affairs & Compliance (Image 4) */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)]">
                <Image
                  src={perspective.imageSrc}
                  alt={perspective.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-[50%_20%]"
                />
              </div>
            </Reveal>

            <Reveal
              direction="right"
              delay={0.08}
              className="lg:col-span-6 space-y-4"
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
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-14 rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-7 md:p-9">
              <Eyebrow>{regulatoryNote.eyebrow}</Eyebrow>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {regulatoryNote.paragraphs.map((note) => (
                  <p
                    key={note}
                    className="type-small text-[var(--ink-600)] leading-relaxed"
                  >
                    {note}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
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
            <p className="mt-6 font-mono text-[14px] font-semibold text-[var(--gold-400)]">
              {engageCta.motto}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <ButtonLink
                href="/book-consultation?service=business-registration-and-corporate-affairs"
                variant="primary"
                size="lg"
                withArrow
              >
                {engageCta.primaryLabel}
              </ButtonLink>
              <ButtonLink
                href="/contact?service=business-registration-and-corporate-affairs#enquiry-form"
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
