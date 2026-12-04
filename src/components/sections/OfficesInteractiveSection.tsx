"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { OFFICE_LOCATIONS } from "@/content/site";
import { OfficeCard } from "@/components/ui/Cards";
import { SectionHeader } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";

const MAP_QUERIES: Record<"abuja" | "dubai" | "london", string> = {
  abuja: "Mall of Dubai, Garki, FCT, Abuja, Nigeria",
  dubai: "Al Nahda, Dubai, United Arab Emirates",
  london: "Colton Building, London, England",
};

/**
 * Interactive Google Maps embed (matching fticonsulting.ng/contact-2/)
 * with hub switcher for Abuja, Dubai, and London.
 */
export function OfficesInteractiveSection({
  showFullCards = true,
}: {
  showFullCards?: boolean;
}) {
  const [selectedId, setSelectedId] = useState<"abuja" | "dubai" | "london">(
    "abuja"
  );
  const selected =
    OFFICE_LOCATIONS.find((o) => o.id === selectedId) ?? OFFICE_LOCATIONS[0];

  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    MAP_QUERIES[selected.id]
  )}&z=14&output=embed`;

  return (
    <section
      id="locations"
      className="bg-[var(--ivory-50)] pbo-section border-t border-[var(--border)]"
    >
      <div className="pbo-container">
        <SectionHeader
          eyebrow="International Presence"
          title="Three strategic corridors: Abuja, Dubai, and London."
          description="Connecting West African enterprise, Middle Eastern capital hubs, and European institutional standards."
        />

        {/* Interactive Google Maps Embed + Hub Switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[10px] overflow-hidden border border-[var(--border)] bg-[var(--navy-950)] text-[var(--ivory-50)] mb-10">
          <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-[var(--border-inverse)] bg-[var(--navy-950)]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-inverse)] px-6 py-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--gold-400)]">
                Interactive Location Map
              </span>
              <div className="flex gap-2">
                {OFFICE_LOCATIONS.map((office) => (
                  <button
                    key={office.id}
                    type="button"
                    onClick={() => setSelectedId(office.id)}
                    className={cn(
                      "rounded-tl-[8px] rounded-br-[8px] px-3.5 py-1.5 font-mono text-[12px] border transition-all duration-300 cursor-pointer",
                      selectedId === office.id
                        ? "border-[var(--gold-500)] bg-[var(--gold-500)] text-[var(--navy-950)] font-semibold"
                        : "border-[var(--border-inverse)] text-[var(--ivory-100)] hover:border-[var(--gold-500)] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[8px] hover:rounded-bl-[8px]"
                    )}
                  >
                    {office.city}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex-1 min-h-[360px] lg:min-h-[420px] w-full bg-[var(--navy-900)]">
              <iframe
                key={selected.id}
                title={`PBO Global Consults ${selected.city} location map`}
                src={embedSrc}
                className="h-full w-full min-h-[360px] lg:min-h-[420px] border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Selected Location Detail Panel */}
          <div className="lg:col-span-5 p-7 lg:p-9 flex flex-col justify-between bg-[var(--navy-900)]">
            <div>
              <p className="type-eyebrow text-[var(--gold-500)]">
                {selected.regionLabel}
              </p>
              <h3 className="type-h2 mt-2 text-[var(--ivory-50)]">
                {selected.city}, {selected.country}
              </h3>
              <p className="mt-2 font-mono text-[12px] text-[var(--gold-400)]">
                Status: {selected.presenceType}
              </p>
              <p className="type-small mt-4 text-[var(--text-inverse-muted)]">
                {selected.description}
              </p>

              <dl className="mt-6 space-y-2.5 border-t border-[var(--border-inverse)] pt-4 text-[14px]">
                <div>
                  <dt className="text-[var(--gold-400)] font-medium">Address</dt>
                  <dd className="text-[var(--ivory-100)]">{selected.address}</dd>
                </div>
                <div>
                  <dt className="text-[var(--gold-400)] font-medium">Phone</dt>
                  <dd className="font-mono text-[13px] text-[var(--ivory-100)]">
                    {selected.phone}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--gold-400)] font-medium">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${selected.email}`}
                      className="text-[var(--ivory-50)] underline decoration-[var(--gold-500)]/60 underline-offset-4"
                    >
                      {selected.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--gold-400)] font-medium">Hours</dt>
                  <dd className="text-[var(--text-inverse-muted)]">
                    {selected.hours}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--border-inverse)]">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  MAP_QUERIES[selected.id]
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--gold-400)] hover:text-[var(--ivory-50)] transition-colors"
              >
                <MapPin className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                <span>Open {selected.city} in Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        {showFullCards ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {OFFICE_LOCATIONS.map((office) => (
              <OfficeCard key={office.id} office={office} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
