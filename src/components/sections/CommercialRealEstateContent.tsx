import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { COMMERCIAL_REAL_ESTATE_CONTENT } from "@/content/commercial-real-estate-capital";

export function CommercialRealEstateContent() {
  const {
    quickMeta,
    executiveOverview,
    clientBackground,
    businessChallenge,
    intervention,
    strategyImplemented,
    measurableResults,
    businessImpact,
    metadata,
  } = COMMERCIAL_REAL_ESTATE_CONTENT;

  return (
    <>
      {/* Quick Classification & Executive Overview */}
      <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {quickMeta.map((item) => (
              <div
                key={item.label}
                className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--gold-700)]">
                  {item.label}
                </p>
                <p className="mt-2 text-[15px] font-medium text-[var(--navy-900)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal direction="left" className="lg:col-span-5">
              <Eyebrow>{executiveOverview.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {executiveOverview.headline}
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
              {executiveOverview.paragraphs.map((paragraph, idx) => (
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

      {/* 01. Client Background */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal direction="left" className="lg:col-span-5">
              <Eyebrow>{clientBackground.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {clientBackground.headline}
              </h2>
            </Reveal>

            <Reveal
              direction="right"
              delay={0.08}
              className="lg:col-span-7 space-y-4"
            >
              {clientBackground.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="type-body text-[var(--text-muted)] pbo-reading"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02. Business Challenge */}
      <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal direction="left" className="lg:col-span-5">
              <Eyebrow>{businessChallenge.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {businessChallenge.headline}
              </h2>
              <p className="type-body mt-5 text-[var(--text-muted)] pbo-reading">
                {businessChallenge.intro}
              </p>
              <div className="mt-8 rounded-[10px] border border-[var(--gold-500)]/40 bg-[var(--surface)] p-6">
                <p className="type-body font-medium text-[var(--navy-900)]">
                  {businessChallenge.closing}
                </p>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-7">
              <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-8">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-700)]">
                  {businessChallenge.leadIn}
                </p>
                <div className="mt-5 space-y-4">
                  {businessChallenge.items.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-5"
                    >
                      <h3 className="type-h4 text-[var(--navy-900)]">
                        {item.title}
                      </h3>
                      <p className="type-small mt-1.5 text-[var(--text-muted)]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03. PBO's Strategic Intervention (Image 2) */}
      <section className="bg-[var(--surface)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6 space-y-4">
              <Eyebrow>{intervention.eyebrow}</Eyebrow>
              <h2 className="type-h2 text-[var(--navy-900)]">
                {intervention.headline}
              </h2>
              {intervention.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="type-body text-[var(--text-muted)] pbo-reading"
                >
                  {paragraph}
                </p>
              ))}
              <p className="pt-2 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-700)]">
                {intervention.leadIn}
              </p>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)]">
                <Image
                  src={intervention.imageSrc}
                  alt={intervention.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {intervention.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.08}>
                <div className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <span className="font-mono text-[12px] font-semibold text-[var(--gold-700)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="type-h4 mt-2 text-[var(--navy-900)]">
                    {pillar.title}
                  </h3>
                  <p className="type-small mt-3 text-[var(--text-muted)] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Strategy Implemented */}
      <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <Reveal>
            <div className="max-w-3xl">
              <Eyebrow>{strategyImplemented.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {strategyImplemented.headline}
              </h2>
              <p className="type-body-lg mt-4 text-[var(--text-muted)] pbo-reading">
                {strategyImplemented.intro}
              </p>
              <p className="mt-5 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-700)]">
                {strategyImplemented.leadIn}
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {strategyImplemented.steps.map((step, idx) => (
              <Reveal key={step.numeral} delay={(idx % 3) * 0.08}>
                <div className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <span className="font-mono text-[12px] font-semibold text-[var(--gold-700)]">
                    MEASURE {step.numeral}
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

      {/* 05. Measurable Results */}
      <section className="bg-[var(--navy-900)] text-[var(--ivory-50)] pbo-section border-b border-[var(--border-inverse)]">
        <div className="pbo-container">
          <Reveal>
            <div className="max-w-3xl">
              <Eyebrow inverse>{measurableResults.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--ivory-50)]">
                {measurableResults.headline}
              </h2>
              <p className="type-body-lg mt-4 text-[var(--text-inverse-muted)] pbo-reading">
                {measurableResults.intro}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {measurableResults.metrics.map((metric, idx) => (
              <Reveal key={metric.label} delay={idx * 0.08}>
                <div className="h-full rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]/65 p-8">
                  <p className="font-display text-[36px] md:text-[44px] font-semibold leading-none text-[var(--gold-400)]">
                    {metric.value}
                  </p>
                  <p className="type-body mt-4 text-[var(--ivory-50)]">
                    {metric.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <p className="type-body-lg mt-8 max-w-3xl text-[var(--text-inverse-muted)]">
              {measurableResults.closing}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 06. Business Impact (Image 3) & Engagement Metadata */}
      <section className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)]">
                <Image
                  src={businessImpact.imageSrc}
                  alt={businessImpact.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-6">
              <Eyebrow>{businessImpact.eyebrow}</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                {businessImpact.headline}
              </h2>
              <p className="type-body mt-4 text-[var(--text-muted)] pbo-reading">
                {businessImpact.intro}
              </p>
              <p className="mt-5 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-700)]">
                {businessImpact.leadIn}
              </p>
              <ul className="mt-4 space-y-3">
                {businessImpact.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-[var(--gold-700)] mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="type-small text-[var(--ink-900)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="type-small mt-6 text-[var(--text-muted)] pbo-reading">
                {businessImpact.closing}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-14 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-8">
              <Eyebrow>Engagement Metadata</Eyebrow>
              <dl className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {metadata.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gold-700)]">
                      {item.label}
                    </dt>
                    <dd className="type-small mt-1.5 font-medium text-[var(--navy-900)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
