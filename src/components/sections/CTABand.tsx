import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/content/site";

export function CTABand({
  eyebrow = "Engage PBO Global Consults",
  title = "Clarity for decisions that define your institution.",
  description = "Speak directly with an advisory partner regarding corporate strategy, capital structuring, operational transformation, or cross-border execution across Abuja, Dubai, and London.",
  primaryLabel = "Book a Consultation",
  primaryHref = "/book-consultation",
  secondaryLabel = "Contact Our Desks",
  secondaryHref = "/contact#enquiry-form",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="bg-[var(--navy-900)] text-[var(--ivory-50)] pbo-section border-t border-[var(--border-inverse)]">
      <div className="pbo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]/60 p-8 lg:p-14">
          <div className="lg:col-span-8">
            <Reveal delay={0} duration={0.8}>
              <Eyebrow inverse>{eyebrow}</Eyebrow>
            </Reveal>
            <Reveal mask delay={0.08} duration={0.9}>
              <h2 className="type-h2 mt-3 text-[#F4F8F6]">{title}</h2>
            </Reveal>
            <Reveal delay={0.16} duration={0.9}>
              <p className="type-body mt-4 text-[var(--text-inverse-muted)] pbo-reading">
                {description}
              </p>
            </Reveal>
            <Reveal delay={0.22} duration={0.85}>
              <p className="mt-4 font-mono text-[12px] tracking-[0.14em] uppercase text-[var(--gold-400)]">
                {SITE_CONFIG.tagline}
              </p>
            </Reveal>
          </div>

          <Reveal
            delay={0.24}
            duration={0.9}
            className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end"
          >
            <ButtonLink
              href={primaryHref}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto lg:w-full"
            >
              {primaryLabel}
            </ButtonLink>
            <ButtonLink
              href={secondaryHref}
              variant="secondary-inverse"
              size="lg"
              withArrow
              className="w-full sm:w-auto lg:w-full"
            >
              {secondaryLabel}
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
