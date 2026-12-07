import type { Metadata } from "next";
import Link from "next/link";
import { ClientLogosSection } from "@/components/sections/ClientLogosSection";
import { CTABand } from "@/components/sections/CTABand";
import { HeroImage } from "@/components/sections/HeroImage";
import { ButtonLink } from "@/components/ui/Button";
import { Badge, Eyebrow, SectionHeader } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { SEGMENTS } from "@/content/segments";
import { getServiceBySlug } from "@/content/services";

export const metadata: Metadata = {
  title: "Who We Serve | PBO Global Consults",
  description:
    "PBO Global Consults advises governments, SMEs, family-owned enterprises, international investors, financial institutions, multinationals, and infrastructure developers.",
};

export default function WhoWeServePage() {
  return (
    <>
      <HeroImage
        breadcrumbs={[{ label: "Who We Serve" }]}
        eyebrow="Client Mandates & Sectors"
        title="Built for leaders navigating high-stakes institutional complexity."
        description="We partner across seven distinct client segments, bringing tailored strategic, financial, operational, and governance solutions to each mandate."
        imageSrc="/images/who-we-serve-hero.jpg"
        imageAlt="C-suite boardroom meeting overlooking a twilight financial skyline"
        imagePosition="upper"
      />

      {/* Quick Anchor Index */}
      <section className="bg-[var(--ivory-100)] border-b border-[var(--border)] py-6">
        <div className="pbo-container">
          <p className="type-eyebrow text-[var(--gold-700)] mb-3">
            Jump to Segment
          </p>
          <div className="flex flex-wrap gap-2.5">
            {SEGMENTS.map((seg, i) => (
              <a
                key={seg.slug}
                href={`#${seg.slug}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-tl-[8px] rounded-br-[8px] border border-[var(--border)] bg-[var(--surface)] px-4 text-[13px] font-medium text-[var(--navy-900)] transition-all duration-300 hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[8px] hover:rounded-bl-[8px] hover:border-[var(--navy-900)]"
              >
                <span className="font-mono text-[11px] text-[var(--gold-700)]">
                  0{i + 1}
                </span>
                <span>{seg.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Seven Segment Sections with Staggered FTI Reveal */}
      <section className="bg-[var(--ivory-50)] pbo-section">
        <div className="pbo-container space-y-10">
          <Reveal>
            <SectionHeader
              eyebrow="Seven Core Client Segments"
              title="Every sector carries distinct governance and capital pressures."
              description="Select any segment below to examine the challenges we resolve, the institutional value we bring, and the relevant PBO practices."
            />
          </Reveal>

          <div className="space-y-8">
            {SEGMENTS.map((segment, index) => {
              const primaryService = segment.relatedServiceSlugs[0];
              return (
                <Reveal key={segment.slug} delay={0.05}>
                  <article
                    id={segment.slug}
                    className="scroll-mt-28 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-8 lg:p-10 transition-all duration-500 hover:border-[var(--gold-500)]"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                      <div className="lg:col-span-5 flex flex-col justify-between">
                        <div>
                          <span className="inline-block rounded-tl-[6px] rounded-br-[6px] bg-[var(--navy-900)] px-3 py-1 font-mono text-[12px] text-[var(--gold-400)]">
                            SEGMENT 0{index + 1}
                          </span>
                          <h2 className="type-h2 mt-4 text-[var(--navy-900)]">
                            {segment.name}
                          </h2>
                          <p className="type-body-lg mt-3 text-[var(--ink-900)]">
                            {segment.headline}
                          </p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-[var(--border)]">
                          <ButtonLink
                            href={`/book-consultation?service=${primaryService}`}
                            variant="primary-dark"
                            size="md"
                            withArrow
                          >
                            {segment.ctaLabel}
                          </ButtonLink>
                        </div>
                      </div>

                      <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-[var(--border)] lg:pl-10">
                        <div>
                          <Eyebrow>Challenges We Help Solve</Eyebrow>
                          <ul className="mt-3 space-y-2.5">
                            {segment.challenges.map((c) => (
                              <li
                                key={c}
                                className="type-body flex items-start gap-3 text-[var(--text-muted)]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-3 h-1.5 w-1.5 shrink-0 bg-[var(--gold-500)]"
                                />
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="border-t border-[var(--border)] pt-5">
                          <Eyebrow>Value PBO Brings</Eyebrow>
                          <p className="type-body mt-2.5 text-[var(--ink-900)] pbo-reading">
                            {segment.valueWeBring}
                          </p>
                        </div>

                        <div className="border-t border-[var(--border)] pt-5">
                          <p className="type-small font-semibold text-[var(--navy-900)] mb-3">
                            Relevant Advisory Practices
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {segment.relatedServiceSlugs.map((slug) => {
                              const srv = getServiceBySlug(slug);
                              if (!srv) return null;
                              return (
                                <Link key={slug} href={`/services/${slug}`}>
                                  <Badge
                                    variant="neutral"
                                    className="hover:border-[var(--navy-900)] transition-colors py-1.5"
                                  >
                                    {srv.title} →
                                  </Badge>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ClientLogosSection background="surface" />

      <CTABand />
    </>
  );
}
