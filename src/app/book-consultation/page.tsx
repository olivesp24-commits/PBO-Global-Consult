import { FileCheck2, Shield, Users } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ConsultationBookingSection } from "@/components/sections/ConsultationBookingSection";
import { HeroImage } from "@/components/sections/HeroImage";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, SectionHeader } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Book a Consultation | PBO Global Consults",
  description:
    "Reserve a confidential strategy, corporate finance, M&A, or transformation consultation with PBO Global Consults' senior partners across Abuja, Dubai, and London.",
};

const BRIEFING_PILLARS = [
  {
    icon: Shield,
    step: "01",
    title: "Bilateral NDA Confidentiality",
    description:
      "Every executive consultation is governed by strict non-disclosure standards from the initial briefing.",
  },
  {
    icon: Users,
    step: "02",
    title: "Senior Partner Attendance",
    description:
      "Speak directly with PBO Managing Directors and Practice Leads, never delegated to junior intake staff.",
  },
  {
    icon: FileCheck2,
    step: "03",
    title: "Diagnostic Scope & Next Steps",
    description:
      "Leave the session with clear structural observations, timeline options, and a tailored engagement framework.",
  },
];

const BOOKING_FAQS = [
  {
    id: "book-faq-1",
    question: "Who attends the initial consultation?",
    answer:
      "Your session is led by the Managing Director or Practice Lead aligned to your selected focus area, ensuring substantive strategic, financial, or operational dialogue from the first minute.",
  },
  {
    id: "book-faq-2",
    question: "What timezones are supported for Abuja, Dubai, and London?",
    answer:
      "Our partners schedule across WAT (UTC+1), GST (UTC+4), and GMT/BST. Select your preferred regional desk on the form or use our live scheduling portal to convert slots automatically.",
  },
  {
    id: "book-faq-3",
    question: "Can we execute a formal NDA before sharing sensitive financials?",
    answer:
      "Yes. Indicate this in your session agenda and our executive desk will issue a mutual NDA prior to your scheduled briefing.",
  },
];

async function BookingWithSearchParams({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const resolved = await searchParams;
  return (
    <ConsultationBookingSection
      key={resolved.service ?? "default"}
      initialServiceSlug={resolved.service}
    />
  );
}

export default function BookConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <>
      <HeroImage
        eyebrow="Executive Briefing"
        title="Book a Confidential Strategy Consultation."
        description="Reserve a focused 30 or 45 minute advisory session with our senior partners to evaluate mandate scope, timelines, and strategic options."
        imageSrc="/images/advisory-boardroom.jpg"
        imageAlt="PBO Global Consults executive boardroom"
      />

      {/* What to Expect in Your Session (Distinct from /contact) */}
      <section className="bg-[var(--ivory-50)] py-16 border-b border-[var(--border)]">
        <div className="pbo-container">
          <Reveal>
            <SectionHeader
              eyebrow="What to Expect"
              title="Structured for boardroom clarity, not sales pitches."
              align="split"
              action={
                <ButtonLink href="/contact" variant="link" withArrow>
                  Prefer general office contact?
                </ButtonLink>
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRIEFING_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.step} delay={idx * 0.08}>
                  <div className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-tl-[10px] rounded-br-[10px] bg-[var(--navy-900)] text-[var(--gold-400)]">
                        <Icon className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[13px] text-[var(--gold-700)]">
                        {pillar.step}
                      </span>
                    </div>
                    <h2 className="type-h3 mt-5 text-[var(--navy-900)]">
                      {pillar.title}
                    </h2>
                    <p className="type-small mt-2.5 text-[var(--text-muted)]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="pbo-container py-16 text-[var(--text-muted)]">
            Loading consultation scheduler...
          </div>
        }
      >
        <BookingWithSearchParams searchParams={searchParams} />
      </Suspense>

      {/* Consultation-Specific FAQ */}
      <section className="bg-[var(--ivory-100)] pbo-section border-t border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal direction="left" className="lg:col-span-5">
              <Eyebrow>Briefing Protocol</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                Frequently asked questions about executive consultations.
              </h2>
            </Reveal>
            <Reveal direction="right" delay={0.1} className="lg:col-span-7">
              <Accordion items={BOOKING_FAQS} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
