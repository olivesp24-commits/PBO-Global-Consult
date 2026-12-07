import type { Metadata } from "next";
import { CTABand } from "@/components/sections/CTABand";
import { HeroImage } from "@/components/sections/HeroImage";
import { Accordion } from "@/components/ui/Accordion";
import { DownloadCard, ServiceCard } from "@/components/ui/Cards";
import { Eyebrow, SectionHeader } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES } from "@/content/services";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Advisory Services | PBO Global Consults",
  description:
    "Explore PBO Global Consults' ten core advisory practices: Business Strategy, Marketing & Brand Growth, Operations, Technology & Digital Innovation, Organisational Transformation, Business Analytics, Corporate Finance, Business Registration & Corporate Affairs Services, Commercial Real Estate & Capital, and Solar Energy.",
};

const WORK_PROCESS = [
  {
    step: "01",
    title: "Discovery & Diagnostic",
    description:
      "Baseline financial, operational, and governance telemetry across units.",
  },
  {
    step: "02",
    title: "Strategic Architecture",
    description:
      "Evaluate scenarios, commercial trade-offs, and target operating models.",
  },
  {
    step: "03",
    title: "Execution Sprint",
    description:
      "Senior partner-led deployment alongside your executive leadership team.",
  },
  {
    step: "04",
    title: "Value Institutionalisation",
    description:
      "Embed KPI scorecards, capability transfer, and sustained P&L impact.",
  },
];

const ENGAGEMENT_FAQS = [
  {
    id: "faq-1",
    question: "How does PBO Global Consults structure multidisciplinary engagements?",
    answer:
      "Mandates frequently span multiple domains, for example pairing Corporate Finance with Operations Management or M&A with Organisational Transformation. Every engagement is led by a single accountable partner integrating specialists from the relevant practices.",
  },
  {
    id: "faq-2",
    question: "Do you advise across Abuja, Dubai, and London seamlessly?",
    answer:
      "Yes. Our practice teams coordinate across West Africa, MENA, and Europe so cross-border clients, international investors, and multinationals work with one unified analytical and governance standard.",
  },
  {
    id: "faq-3",
    question: "How quickly can a discovery diagnostic begin?",
    answer:
      "Following an initial confidential consultation and scope alignment, our practice leads typically mobilise diagnostic teams within one to two weeks depending on mandate complexity.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <HeroImage
        breadcrumbs={[{ label: "Services" }]}
        eyebrow="Advisory Capabilities"
        title="Ten integrated practices designed to simplify complexity."
        description="From boardroom strategy and corporate finance to digital architecture, M&A execution, and ESG governance, our practices translate ambiguity into measurable enterprise value."
        imageSrc="/images/corporate/african-corporate-executive.jpg"
        imageAlt="PBO Global Consults advisory practice lead"
        imagePosition="upper"
      />

      {/* FTI `service_box.style_one` 3x3 Visual Directory */}
      <section className="bg-[var(--ivory-50)] pbo-section">
        <div className="pbo-container">
          <Reveal>
            <SectionHeader
              eyebrow="Practice Directory"
              title="Select a practice to inspect scope, deliverables, and methodology."
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={(idx % 3) * 0.08}>
                <ServiceCard service={service} showImage />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FTI Work Process 4-Step Band */}
      <section className="bg-[var(--navy-900)] text-[var(--ivory-50)] pbo-section">
        <div className="pbo-container">
          <Reveal>
            <SectionHeader
              eyebrow="Our Work Process"
              title="A disciplined four-step path from ambiguity to measurable ROI."
              inverse
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORK_PROCESS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <div className="h-full rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-tl-[8px] rounded-br-[8px] bg-[var(--gold-500)] font-mono text-[13px] font-semibold text-[var(--navy-950)]">
                    {item.step}
                  </span>
                  <h3 className="type-h3 mt-5 text-[var(--ivory-50)]">
                    {item.title}
                  </h3>
                  <p className="type-small mt-3 text-[var(--text-inverse-muted)]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Methodology & FAQ */}
      <section className="bg-[var(--surface)] pbo-section border-t border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal direction="left" className="lg:col-span-5">
              <Eyebrow>How We Engage</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                Disciplined advisory from diagnosis through sustained execution.
              </h2>
              <p className="type-body mt-4 text-[var(--text-muted)] pbo-reading">
                We avoid static slideware. Every mandate follows an evidence-led
                cadence calibrated to your board cycle and operational urgency.
              </p>
            </Reveal>
            <Reveal direction="right" delay={0.1} className="lg:col-span-7">
              <Accordion items={ENGAGEMENT_FAQS} />
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-14">
            <DownloadCard
              title={SITE_CONFIG.companyProfile.title}
              description="Download an overview of all ten PBO Global Consults service lines and cross-border advisory corridors."
              fileLabel="Download Service Overview"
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
