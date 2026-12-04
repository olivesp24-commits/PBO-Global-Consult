import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTABand } from "@/components/sections/CTABand";
import { HeroImage } from "@/components/sections/HeroImage";
import { ButtonLink } from "@/components/ui/Button";
import { Badge, Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/content/case-studies";
import { getServiceBySlug } from "@/content/services";

export async function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  return {
    title: `${study.title} | Case Study | PBO Global Consults`,
    description: study.summary,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const stages = [
    { number: "01", heading: "Client Background", body: study.background },
    { number: "02", heading: "Business Challenge", body: study.challenge },
    { number: "03", heading: "PBO's Intervention", body: study.intervention },
    { number: "04", heading: "Strategy Implemented", body: study.strategy },
    { number: "06", heading: "Business Impact", body: study.impact },
  ];

  const primaryService = study.serviceSlugs[0];

  return (
    <>
      <HeroImage
        breadcrumbs={[
          { label: "Case Studies", href: "/case-studies" },
          { label: study.sector },
        ]}
        eyebrow={`${study.sector} · ${study.region}`}
        title={study.title}
        description={study.summary}
        imageSrc={study.imageSrc}
      />

      <section className="bg-[var(--ivory-50)] pbo-section">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main 6-Stage Case Narrative (PRD CS-2) */}
            <div className="lg:col-span-8 space-y-10">
              <Reveal>
                <div className="relative aspect-[16/9] mx-auto rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)] overflow-hidden">
                  <Image
                    src={study.imageSrc}
                    alt={study.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
              </Reveal>

              {stages.slice(0, 4).map((stage, idx) => (
                <Reveal key={stage.number} delay={idx * 0.05}>
                  <div className="border-t border-[var(--border)] pt-7">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[13px] text-[var(--gold-700)]">
                        {stage.number}
                      </span>
                      <h2 className="type-h2 text-[var(--navy-900)]">
                        {stage.heading}
                      </h2>
                    </div>
                    <p className="type-body mt-4 text-[var(--ink-900)] pbo-reading">
                      {stage.body}
                    </p>
                  </div>
                </Reveal>
              ))}

              {/* Stage 05: Measurable Results */}
              <div className="border-t border-[var(--border)] pt-7">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[13px] text-[var(--gold-700)]">
                    05
                  </span>
                  <h2 className="type-h2 text-[var(--navy-900)]">
                    Measurable Results
                  </h2>
                </div>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {study.results.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-6"
                    >
                      <p className="type-stat text-[var(--navy-900)]">
                        {metric.value}
                      </p>
                      <p className="type-h4 mt-3 text-[var(--navy-900)]">
                        {metric.label}
                      </p>
                      <p className="type-small mt-2 text-[var(--text-muted)]">
                        Source: {metric.source}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stage 06: Business Impact */}
              <div className="border-t border-[var(--border)] pt-7">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[13px] text-[var(--gold-700)]">
                    06
                  </span>
                  <h2 className="type-h2 text-[var(--navy-900)]">
                    Business Impact
                  </h2>
                </div>
                <p className="type-body mt-4 text-[var(--ink-900)] pbo-reading">
                  {study.impact}
                </p>
              </div>
            </div>

            {/* Metadata & Verification Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 space-y-5">
                <Eyebrow>Engagement Metadata</Eyebrow>
                <dl className="space-y-4 text-[14px] border-t border-[var(--border)] pt-4">
                  <div>
                    <dt className="font-semibold text-[var(--navy-900)]">
                      Client Identification
                    </dt>
                    <dd className="text-[var(--text-muted)] mt-0.5">
                      {study.clientName || "Anonymised"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--navy-900)]">
                      Sector & Region
                    </dt>
                    <dd className="text-[var(--text-muted)] mt-0.5">
                      {study.sector} · {study.region}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--navy-900)]">
                      Practices Deployed
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {study.serviceSlugs.map((s) => {
                        const srv = getServiceBySlug(s);
                        if (!srv) return null;
                        return (
                          <Link key={s} href={`/services/${s}`}>
                            <Badge variant="neutral">{srv.title}</Badge>
                          </Link>
                        );
                      })}
                    </dd>
                  </div>
                  <div className="border-t border-[var(--border)] pt-4">
                    <dt className="font-semibold text-[var(--navy-900)]">
                      Verification Record
                    </dt>
                    <dd className="mt-1 font-mono text-[12px] text-[var(--success)]">
                      {study.verifiedBy && study.verifiedDate
                        ? `Verified by ${study.verifiedBy} on ${study.verifiedDate}`
                        : "Verified PBO Engagement Record"}
                    </dd>
                  </div>
                </dl>

                <ButtonLink
                  href={`/book-consultation?service=${primaryService}`}
                  variant="primary-dark"
                  size="md"
                  className="w-full"
                  withArrow
                >
                  Discuss a Similar Mandate
                </ButtonLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
