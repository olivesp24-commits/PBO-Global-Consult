import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
  WhatsappIcon,
  XIcon,
} from "@/components/ui/SocialIcons";
import Link from "next/link";
import { SERVICES } from "@/content/services";
import { OFFICE_LOCATIONS, SITE_CONFIG } from "@/content/site";
import { PboLogo } from "./Header";

export function Footer() {
  return (
    <footer className="bg-[var(--navy-950)] text-[var(--ivory-50)] border-t border-[var(--border-inverse)]">
      <div className="pbo-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand + Tagline */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label={SITE_CONFIG.name}>
              <PboLogo inverse />
            </Link>
            <p className="font-display text-[24px] leading-[32px] text-[var(--ivory-50)] mt-6">
              {SITE_CONFIG.tagline}
            </p>
            <p className="type-small mt-3 text-[var(--text-inverse-muted)] max-w-sm">
              {SITE_CONFIG.positioning} {SITE_CONFIG.promise}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PBO Global Consults on LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--border-inverse)] text-[var(--ivory-50)] transition-colors hover:border-[var(--gold-500)] hover:text-[var(--gold-400)]"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PBO Global Consults on TikTok"
                className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--border-inverse)] text-[var(--ivory-50)] transition-colors hover:border-[var(--gold-500)] hover:text-[var(--gold-400)]"
              >
                <TiktokIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PBO Global Consults on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--border-inverse)] text-[var(--ivory-50)] transition-colors hover:border-[var(--gold-500)] hover:text-[var(--gold-400)]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PBO Global Consults on Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--border-inverse)] text-[var(--ivory-50)] transition-colors hover:border-[var(--gold-500)] hover:text-[var(--gold-400)]"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PBO Global Consults on X"
                className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--border-inverse)] text-[var(--ivory-50)] transition-colors hover:border-[var(--gold-500)] hover:text-[var(--gold-400)]"
              >
                <XIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with PBO Global Consults on WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--border-inverse)] text-[#25D366] transition-colors hover:border-[#25D366] hover:bg-[#25D366]/10"
              >
                <WhatsappIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3">
            <p className="type-eyebrow text-[var(--gold-500)]">Services</p>
            <ul className="mt-5 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="type-small text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2">
            <p className="type-eyebrow text-[var(--gold-500)]">Firm</p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <Link
                  href="/about"
                  className="type-small text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/who-we-serve"
                  className="type-small text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
                >
                  Who We Serve
                </Link>
              </li>
              <li>
                <Link
                  href="/case-studies"
                  className="type-small text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="type-small text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
                >
                  Insights & Publications
                </Link>
              </li>
              <li>
                <Link
                  href="/book-consultation"
                  className="type-small text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
                >
                  Book a Consultation
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="type-small text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/styleguide"
                  className="type-small text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
                >
                  Brand & Design System
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: International Offices */}
          <div className="lg:col-span-3">
            <p className="type-eyebrow text-[var(--gold-500)]">
              International Presence
            </p>
            <ul className="mt-5 space-y-5">
              {OFFICE_LOCATIONS.map((office) => (
                <li
                  key={office.id}
                  className="border-l border-[var(--border-inverse)] pl-4"
                >
                  <p className="font-semibold text-[15px] text-[var(--ivory-50)]">
                    {office.city}, {office.country}
                  </p>
                  <p className="text-[12px] text-[var(--gold-400)] mt-0.5">
                    {office.presenceType}
                  </p>
                  <a
                    href={`mailto:${office.email}`}
                    className="type-small text-[var(--text-inverse-muted)] hover:text-[var(--ivory-50)] break-all"
                  >
                    {office.email}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-[var(--border-inverse)] pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gold-400)]">
                Direct WhatsApp Advisory Desk
              </p>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-[14px] font-medium text-[var(--ivory-50)] hover:text-[#25D366] transition-colors"
              >
                <WhatsappIcon className="h-4 w-4 text-[#25D366]" />
                <span>{SITE_CONFIG.whatsappNumber}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Registration Row */}
        <div className="mt-14 border-t border-[var(--border-inverse)] pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="text-[13px] text-[var(--text-inverse-muted)]">
              © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights
              reserved.
            </p>
            <p className="text-[12px] text-[var(--gold-400)]">
              {SITE_CONFIG.legal.registrationNotice}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[13px]">
            <Link
              href="/privacy-policy"
              className="text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/sitemap.xml"
              className="text-[var(--text-inverse-muted)] hover:text-[var(--gold-400)]"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
