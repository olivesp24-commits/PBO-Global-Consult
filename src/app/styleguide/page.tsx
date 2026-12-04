import type { Metadata } from "next";
import Image from "next/image";
import { HeroImage } from "@/components/sections/HeroImage";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Design System & Brand Sheet | PBO Global Consults",
  robots: { index: false, follow: false },
};

const PALETTE = [
  { token: "navy-950", hex: "#050E21", role: "Footer, hero overlay base" },
  { token: "navy-900", hex: "#0A1A3A", role: "Primary brand, dark sections" },
  { token: "navy-800", hex: "#10265A", role: "Hover on navy surfaces" },
  { token: "navy-700", hex: "#1B3677", role: "Links on light, focus rings" },
  { token: "gold-500", hex: "#C9A96E", role: "Champagne accents, CTA on navy" },
  { token: "gold-700", hex: "#8A6A2F", role: "AA-safe gold text on ivory/white" },
  { token: "ivory-50", hex: "#FBF8F1", role: "Primary page canvas" },
  { token: "ivory-100", hex: "#F4EFE3", role: "Alternate section background" },
  { token: "ink-900", hex: "#141B2B", role: "Body text on light" },
];

export default function StyleguidePage() {
  return (
    <>
      <HeroImage
        breadcrumbs={[{ label: "Design System & Brand Sheet" }]}
        eyebrow="Internal Route · noindex"
        title="PBO Global Consults: Design System & Brand Sheet"
        description="Living reference of color tokens, typography hierarchy, 10px card geometry, button variants, and aligned social brand templates."
        imageSrc="/images/advisory-boardroom.jpg"
        imageAlt="Minimalist executive boardroom showcasing PBO brand palette"
      />

      <section className="bg-[var(--ivory-50)] pbo-section">
        <div className="pbo-container space-y-16">
          {/* Color Tokens */}
          <div>
            <Eyebrow>01 · Color Tokens</Eyebrow>
            <h2 className="type-h2 mt-2 text-[var(--navy-900)]">
              Brand Palette
            </h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PALETTE.map((swatch) => (
                <div
                  key={swatch.token}
                  className="rounded-[10px] overflow-hidden border border-[var(--border)] bg-[var(--surface)]"
                >
                  <div
                    className="h-24 w-full border-b border-[var(--border)]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[13px] font-medium text-[var(--navy-900)]">
                        {swatch.token}
                      </span>
                      <span className="font-mono text-[13px] text-[var(--gold-700)]">
                        {swatch.hex}
                      </span>
                    </div>
                    <p className="type-small mt-1 text-[var(--text-muted)]">
                      {swatch.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div>
            <Eyebrow>02 · Typography</Eyebrow>
            <h2 className="type-h2 mt-2 text-[var(--navy-900)]">
              Cormorant Garamond · Inter · JetBrains Mono
            </h2>
            <div className="mt-6 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-8 space-y-6">
              <div>
                <p className="font-mono text-[12px] text-[var(--gold-700)]">
                  type-display (72/76 desktop · 44/48 mobile)
                </p>
                <p className="type-display text-[var(--navy-900)] mt-1">
                  Complexity and Urgency. Simplified.
                </p>
              </div>
              <div className="border-t border-[var(--border)] pt-5">
                <p className="font-mono text-[12px] text-[var(--gold-700)]">
                  type-h1 (56/62 desktop · 38/44 mobile)
                </p>
                <p className="type-h1 text-[var(--navy-900)] mt-1">
                  Beyond Complexity. Into Possibility.
                </p>
              </div>
              <div className="border-t border-[var(--border)] pt-5">
                <p className="font-mono text-[12px] text-[var(--gold-700)]">
                  type-stat (JetBrains Mono 64/64)
                </p>
                <p className="type-stat text-[var(--navy-900)] mt-1">
                  09 · 07 · 03
                </p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div>
            <Eyebrow>03 · Interactive Primitives</Eyebrow>
            <h2 className="type-h2 mt-2 text-[var(--navy-900)]">Buttons</h2>
            <div className="mt-6 flex flex-wrap items-center gap-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-8">
              <Button variant="primary-dark">Primary Dark</Button>
              <Button variant="secondary">Explore Our Services</Button>
              <Button variant="link" withArrow>
                Inline Link
              </Button>
              <div className="rounded-[10px] bg-[var(--navy-900)] p-4 flex flex-wrap gap-4">
                <Button variant="primary">Book a Consultation</Button>
                <Button variant="secondary-inverse">Secondary Inverse</Button>
              </div>
            </div>
          </div>

          {/* Social & Instagram Brand Consistency Sheet */}
          <div>
            <Eyebrow>04 · Social Brand Sheet (Instagram Alignment)</Eyebrow>
            <h2 className="type-h2 mt-2 text-[var(--navy-900)]">
              Shared Editorial Social Templates
            </h2>
            <p className="type-body mt-2 text-[var(--text-muted)] pbo-reading">
              Instagram and LinkedIn graphics share the identical deep navy,
              champagne gold, and ivory palette, Cormorant Garamond + Inter
              typography, and approved brand taglines.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Quote Card Template */}
              <div className="aspect-square rounded-[10px] bg-[var(--navy-900)] text-[var(--ivory-50)] p-8 flex flex-col justify-between border border-[var(--border-inverse)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src="/images/pbo-logo.png"
                      alt="PBO Global Consults Logo"
                      width={28}
                      height={28}
                      className="h-7 w-7 object-contain"
                    />
                    <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--gold-500)]">
                      PBO Global Consults
                    </span>
                  </div>
                  <span className="h-[1px] w-10 bg-[var(--gold-500)]" />
                </div>
                <p className="font-display text-[30px] leading-[36px]">
                  “{SITE_CONFIG.positioning}”
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gold-400)]">
                  {SITE_CONFIG.tagline}
                </p>
              </div>

              {/* Insight Card Template */}
              <div className="aspect-square rounded-[10px] bg-[var(--ivory-50)] text-[var(--navy-900)] p-8 flex flex-col justify-between border border-[var(--border)]">
                <span className="type-eyebrow text-[var(--gold-700)]">
                  Quarterly Outlook
                </span>
                <div>
                  <h3 className="font-display text-[28px] leading-[34px] font-semibold">
                    Capital Allocation Across the Abuja, Dubai, and London Corridor
                  </h3>
                  <p className="type-small mt-3 text-[var(--text-muted)]">
                    Boardroom governance & cross-border structuring.
                  </p>
                </div>
                <div className="border-t border-[var(--gold-500)] pt-3 flex justify-between font-mono text-[11px]">
                  <span>PBO INSIGHTS</span>
                  <span>@pbo_gc</span>
                </div>
              </div>

              {/* Office / Presence Card Template */}
              <div className="aspect-square rounded-[10px] bg-[var(--navy-950)] text-[var(--ivory-50)] p-8 flex flex-col justify-between border border-[var(--border-inverse)]">
                <span className="type-eyebrow text-[var(--gold-500)]">
                  International Presence
                </span>
                <div className="space-y-3">
                  <p className="font-display text-[34px] leading-none">Abuja</p>
                  <p className="font-display text-[34px] leading-none text-[var(--gold-400)]">
                    Dubai
                  </p>
                  <p className="font-display text-[34px] leading-none">London</p>
                </div>
                <p className="type-small text-[var(--text-inverse-muted)]">
                  {SITE_CONFIG.promise}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-6 flex items-center gap-5">
              <Image
                src="/images/pbo-logo.png"
                alt="Official PBO Global Consults Logo"
                width={48}
                height={48}
                className="h-12 w-12 object-contain shrink-0"
              />
              <div>
                <p className="type-h4 text-[var(--navy-900)]">
                  Official Brand Mark Active
                </p>
                <p className="type-small text-[var(--text-muted)]">
                  Applied across the header, footer, mobile drawer, favicon, and
                  social brand sheet templates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
