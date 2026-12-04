import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { HeroImage } from "@/components/sections/HeroImage";
import { OfficesInteractiveSection } from "@/components/sections/OfficesInteractiveSection";
import { Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { OFFICE_LOCATIONS, SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us | PBO Global Consults",
  description:
    "Connect with PBO Global Consults' regional desks in Abuja, Dubai, and London, submit a general or RFP enquiry, or explore our office locations.",
};

async function EnquiryWithSearchParams({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const resolved = await searchParams;
  return (
    <EnquirySection
      key={resolved.service ?? "default"}
      initialServiceSlug={resolved.service}
    />
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const localBusinessJsonLd = OFFICE_LOCATIONS.map((office) => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${SITE_CONFIG.name} ${office.city}`,
    email: office.email,
    telephone: office.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: office.city,
      addressCountry: office.country,
      streetAddress: office.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: office.lat,
      longitude: office.lng,
    },
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      />

      <HeroImage
        eyebrow="Global Advisory Desks"
        title="Contact our regional offices in Abuja, Dubai, and London."
        description="Reach out for corporate enquiries, RFP invitations, institutional partnerships, and regional desk correspondence."
        imageSrc="/images/office-abuja.jpg"
        imageAlt="Abuja corporate business district twilight skyline"
      />

      {/* FTI `contact-2` Top 3 `icon_box_all` Hub Cards */}
      <section className="bg-[var(--ivory-50)] py-14 border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFICE_LOCATIONS.map((office, idx) => (
              <Reveal key={office.id} delay={idx * 0.08}>
                <div className="h-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-tl-[10px] rounded-br-[10px] bg-[var(--navy-900)] text-[var(--gold-400)]">
                      <MapPin className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                    </div>
                    <div>
                      <Eyebrow>{office.regionLabel}</Eyebrow>
                      <h2 className="type-h3 mt-1 text-[var(--navy-900)]">
                        {office.city}, {office.country}
                      </h2>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-4 text-[14px] text-[var(--text-muted)]">
                    <p>{office.address}</p>
                    <p className="flex items-center gap-2 font-mono text-[13px] text-[var(--navy-900)]">
                      <Phone className="h-3.5 w-3.5 text-[var(--gold-700)]" aria-hidden="true" />
                      <span>{office.phone}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-[var(--gold-700)]" aria-hidden="true" />
                      <a
                        href={`mailto:${office.email}`}
                        className="text-[var(--navy-700)] hover:underline"
                      >
                        {office.email}
                      </a>
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="pbo-container py-16 text-[var(--text-muted)]">
            Loading advisory intake form...
          </div>
        }
      >
        <EnquiryWithSearchParams searchParams={searchParams} />
      </Suspense>

      <OfficesInteractiveSection showFullCards />
    </>
  );
}
