import {
  ArrowRight,
  Briefcase,
  Building2,
  Compass,
  Download,
  Globe,
  Landmark,
  MapPin,
  TrendingUp,
  UserRound,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type {
  AudienceSegment,
  CaseStudyItem,
  InsightItem,
  LeaderProfile,
  OfficeLocation,
  ServiceItem,
  TestimonialItem,
} from "@/content/types";
import { formatDate } from "@/lib/utils";
import { Badge, PlaceholderNotice } from "./Primitives";
import { LinkedinIcon } from "./SocialIcons";

const SEGMENT_ICONS = {
  Landmark,
  TrendingUp,
  Users,
  Globe,
  Building2,
  Briefcase,
  Compass,
};

/**
 * ServiceCard:
 * - Compact mode (homepage): numeral, title, 2-line summary, arrow link
 * - Visual mode (`/services` directory, FTI `service_box.style_one` pattern): top image with hover curtain + zoom, floating numeral tag, title, summary, read more
 */
export function ServiceCard({
  service,
  showImage = false,
}: {
  service: ServiceItem;
  showImage?: boolean;
}) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col justify-between rounded-[10px] overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1.5 hover:border-[var(--gold-500)]"
    >
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 z-20 h-[2px] w-0 bg-[var(--gold-500)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:w-full"
      />

      {showImage ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--navy-900)]">
          <Image
            src={service.heroImageSrc}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
            className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[var(--navy-950)]/70 via-[var(--navy-950)]/20 to-transparent transition-colors duration-500 group-hover:from-[var(--navy-950)]/80"
          />
          <span className="absolute bottom-3 left-4 rounded-tl-[8px] rounded-br-[8px] bg-transparent px-3 py-1 font-mono text-[12px] font-medium tracking-[0.08em] text-[var(--gold-400)] border border-[var(--gold-500)]/50">
            {service.numeral}
          </span>
        </div>
      ) : null}

      <div className="flex flex-1 flex-col justify-between p-8">
        <div>
          {!showImage ? (
            <span className="font-mono text-[13px] font-medium tracking-[0.08em] text-[var(--gold-700)]">
              {service.numeral}
            </span>
          ) : null}
          <h3
            className={`type-h3 text-[var(--navy-900)] group-hover:text-[var(--navy-700)] transition-colors ${
              showImage ? "mt-1" : "mt-4"
            }`}
          >
            {service.title}
          </h3>
          <p className="type-body mt-3 text-[var(--text-muted)] line-clamp-2">
            {service.shortSummary}
          </p>
        </div>

        <div className="mt-8 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--navy-900)]">
          <span className="border-b border-[var(--gold-500)] pb-0.5">
            Read More
          </span>
          <ArrowRight
            className="h-4 w-4 stroke-[1.75] text-[var(--gold-700)] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}

/**
 * AudienceCard:
 * Icon, segment name, challenge, value we bring.
 */
export function AudienceCard({
  segment,
  compact = false,
}: {
  segment: AudienceSegment;
  compact?: boolean;
}) {
  const Icon = SEGMENT_ICONS[segment.iconName];

  return (
    <article className="group flex flex-col justify-between rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 lg:p-8 transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1 hover:border-[var(--gold-500)]">
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-tl-[10px] rounded-br-[10px] border border-[var(--border)] bg-[var(--ivory-50)] text-[var(--gold-700)] transition-all duration-500 group-hover:rounded-tl-none group-hover:rounded-br-none group-hover:rounded-tr-[10px] group-hover:rounded-bl-[10px] group-hover:bg-[var(--navy-900)] group-hover:text-[var(--gold-400)]">
            <Icon className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
          </div>
          <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--ink-600)]">
            Sector Focus
          </span>
        </div>

        <h3 className="type-h3 mt-6 text-[var(--navy-900)]">{segment.name}</h3>

        {compact ? (
          <p className="type-body mt-3 text-[var(--text-muted)]">
            {segment.headline}
          </p>
        ) : (
          <>
            <div className="mt-5 border-t border-[var(--border)] pt-4">
              <p className="type-eyebrow text-[var(--gold-700)]">
                Key Challenges
              </p>
              <ul className="mt-2.5 space-y-2">
                {segment.challenges.map((ch) => (
                  <li
                    key={ch}
                    className="type-small flex items-start gap-2.5 text-[var(--text-muted)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 bg-[var(--gold-500)]"
                    />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-[var(--border)] pt-4">
              <p className="type-eyebrow text-[var(--navy-900)]">
                Value We Bring
              </p>
              <p className="type-small mt-2 text-[var(--ink-900)]">
                {segment.valueWeBring}
              </p>
            </div>
          </>
        )}
      </div>

      <div className="mt-7 pt-4 border-t border-[var(--border)]">
        <Link
          href={`/who-we-serve#${segment.slug}`}
          className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--navy-900)]"
        >
          <span className="border-b border-[var(--gold-500)] pb-0.5">
            {compact ? "See how we serve" : segment.ctaLabel}
          </span>
          <ArrowRight
            className="h-4 w-4 stroke-[1.75] text-[var(--gold-700)] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}

/**
 * CaseStudyCard:
 * Image (3:2), sector tag, title, one result, read more link with FTI hover lift.
 */
export function CaseStudyCard({
  study,
  showDraftBadge = false,
}: {
  study: CaseStudyItem;
  showDraftBadge?: boolean;
}) {
  const headlineMetric = study.results[0];

  return (
    <article className="group flex flex-col rounded-[10px] overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1.5 hover:border-[var(--gold-500)]">
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-[var(--navy-900)]">
        <Image
          src={study.imageSrc}
          alt={study.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          className="object-cover object-[50%_20%] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--navy-950)]/20 transition-colors duration-500 group-hover:bg-[var(--navy-950)]/35"
        />
        {showDraftBadge && study.isPlaceholder ? (
          <span className="absolute top-3 left-3 rounded-[6px] border border-[var(--gold-500)]/50 bg-transparent px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ivory-50)]">
            Awaiting Sign-Off
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between p-7">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="neutral">{study.sector}</Badge>
            <span className="type-small text-[var(--ink-600)]">
              {study.region}
            </span>
          </div>

          <h3 className="type-h3 mt-4 text-[var(--navy-900)]">
            <Link
              href={`/case-studies/${study.slug}`}
              className="hover:text-[var(--navy-700)] transition-colors"
            >
              {study.title}
            </Link>
          </h3>

          <p className="type-small mt-3 text-[var(--text-muted)]">
            {study.summary}
          </p>
        </div>

        <div className="mt-6 border-t border-[var(--border)] pt-5 flex items-end justify-between gap-4">
          {headlineMetric ? (
            <div>
              <p className="font-mono text-[22px] font-medium text-[var(--navy-900)] leading-none">
                {headlineMetric.value}
              </p>
              <p className="type-small mt-1 text-[var(--ink-600)]">
                {headlineMetric.label}
              </p>
            </div>
          ) : null}

          <Link
            href={`/case-studies/${study.slug}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--navy-900)] border-b border-[var(--gold-500)] pb-0.5 shrink-0"
          >
            <span>View brief</span>
            <ArrowRight
              className="h-4 w-4 stroke-[1.75] text-[var(--gold-700)] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * InsightCard:
 * FTI `news_box` inspired card with category pill, smooth zoom, read time, and arrow slide.
 */
export function InsightCard({
  insight,
  showDraftBadge = false,
}: {
  insight: InsightItem;
  showDraftBadge?: boolean;
}) {
  return (
    <article className="group flex flex-col rounded-[10px] overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1.5 hover:border-[var(--gold-500)]">
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-[var(--navy-900)]">
        <Image
          src={insight.imageSrc}
          alt={insight.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          className="object-cover object-[50%_20%] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[var(--navy-950)]/70 via-[var(--navy-950)]/15 to-transparent transition-colors duration-500 group-hover:from-[var(--navy-950)]/80"
        />
        <span className="absolute top-3 right-3 rounded-tl-[8px] rounded-br-[8px] bg-transparent px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ivory-50)] border border-[var(--gold-500)]/55">
          {insight.category}
        </span>
        {showDraftBadge && insight.isPlaceholder ? (
          <span className="absolute top-3 left-3 rounded-[6px] border border-[var(--gold-500)]/50 bg-transparent px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ivory-50)]">
            Editorial Draft
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between p-7">
        <div>
          <div className="flex items-center justify-between gap-2">
            <time
              dateTime={insight.publishedAt}
              className="font-mono text-[12px] text-[var(--gold-700)]"
            >
              {formatDate(insight.publishedAt)}
            </time>
            <span className="font-mono text-[12px] text-[var(--ink-600)]">
              {insight.readTime}
            </span>
          </div>

          <h3 className="type-h3 mt-3 text-[var(--navy-900)]">
            <Link
              href={`/insights/${insight.slug}`}
              className="hover:text-[var(--navy-700)] transition-colors"
            >
              {insight.title}
            </Link>
          </h3>

          <p className="type-small mt-3 text-[var(--text-muted)] line-clamp-3">
            {insight.excerpt}
          </p>
        </div>

        <div className="mt-6 border-t border-[var(--border)] pt-4 flex items-center justify-between gap-3">
          <span className="type-small text-[var(--ink-600)] truncate">
            {insight.authorRole}
          </span>
          <Link
            href={`/insights/${insight.slug}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--navy-900)] border-b border-[var(--gold-500)] pb-0.5 shrink-0"
          >
            <span>Read More</span>
            <ArrowRight
              className="h-4 w-4 stroke-[1.75] text-[var(--gold-700)] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * LeaderCard following FTI `.team_box.style_one`:
 * Full-bleed portrait with bottom navy gradient overlay, executive role + name overlaid cleanly,
 * smooth hover zoom, and interactive profile drawer/modal button.
 */
export function LeaderCard({
  leader,
  onSelect,
}: {
  leader: LeaderProfile;
  onSelect?: (leader: LeaderProfile) => void;
}) {
  return (
    <article className="group flex flex-col rounded-[10px] overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1.5 hover:border-[var(--gold-500)]">
      <div className="relative h-[380px] w-full overflow-hidden bg-[var(--navy-950)]">
        {leader.photoSrc ? (
          <Image
            src={leader.photoSrc}
            alt={leader.photoAlt}
            fill
            sizes="(max-width: 768px) 100vw, 380px"
            className="object-cover object-[50%_20%] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-[10px] border border-[var(--gold-500)]/40 text-[var(--gold-500)]">
              <UserRound className="h-8 w-8 stroke-[1.25]" aria-hidden="true" />
            </div>
          </div>
        )}

        {/* Signature FTI bottom gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--navy-950)] via-[var(--navy-950)]/35 to-transparent transition-opacity duration-500"
        />

        <div className="absolute inset-x-0 bottom-0 p-6 text-[var(--ivory-50)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--gold-400)]">
            {leader.role}
          </p>
          <h3 className="font-display text-[26px] leading-[32px] font-semibold mt-1 text-[var(--ivory-50)]">
            {leader.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap gap-1.5">
            {leader.qualifications.slice(0, 3).map((q) => (
              <span
                key={q}
                className="rounded-[6px] border border-[var(--border)] bg-[var(--ivory-50)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-600)]"
              >
                {q}
              </span>
            ))}
          </div>
          <p className="type-small mt-4 text-[var(--text-muted)] line-clamp-3">
            {leader.experienceSummary}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
          {onSelect ? (
            <button
              type="button"
              onClick={() => onSelect(leader)}
              className="inline-flex items-center gap-2 rounded-tl-[8px] rounded-br-[8px] border border-[var(--navy-900)] bg-[var(--navy-900)] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--ivory-50)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[8px] hover:rounded-bl-[8px] hover:bg-transparent hover:text-[var(--navy-900)] cursor-pointer"
            >
              <span>View Profile</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <span className="type-small text-[var(--ink-600)]">
              Executive Profile
            </span>
          )}

          {leader.linkedinUrl ? (
            <a
              href={leader.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${leader.name} on LinkedIn`}
              className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border)] text-[var(--navy-900)] hover:border-[var(--navy-900)] transition-colors"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          ) : (
            <span
              title="LinkedIn URL pending"
              className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border)] text-[var(--ink-400)]"
              aria-hidden="true"
            >
              <LinkedinIcon className="h-4 w-4" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * TestimonialCard:
 * Quote, name, role, company.
 */
export function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <blockquote className="flex flex-col justify-between rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-8">
      <div>
        {item.isPlaceholder ? (
          <PlaceholderNotice
            label="Pending Client Permission"
            detail="Placeholder slot: will only publish with signed approval."
            className="mb-6"
          />
        ) : null}
        <p className="font-display text-[24px] leading-[34px] font-medium text-[var(--navy-900)]">
          “{item.quote}”
        </p>
      </div>
      <footer className="mt-8 border-t border-[var(--border)] pt-4">
        <p className="type-h4 text-[var(--navy-900)]">{item.name}</p>
        <p className="type-small text-[var(--text-muted)]">
          {item.role}, {item.company}
        </p>
      </footer>
    </blockquote>
  );
}

/**
 * OfficeCard:
 * City, address, phone, email, hours, "Get directions".
 */
export function OfficeCard({ office }: { office: OfficeLocation }) {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${office.lat},${office.lng}`;

  return (
    <article className="group flex flex-col rounded-[10px] overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1.5 hover:border-[var(--gold-500)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--navy-900)]">
        <Image
          src={office.imageSrc}
          alt={office.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--navy-950)]/85 via-[var(--navy-950)]/25 to-transparent"
        />
        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
          <div>
            <p className="type-eyebrow text-[var(--gold-400)]">
              {office.regionLabel}
            </p>
            <h3 className="type-h2 text-[var(--ivory-50)]">{office.city}</h3>
          </div>
          <span className="font-mono text-[12px] text-[var(--ivory-100)]">
            {office.timezone}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-7">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge variant={office.confirmedInWriting ? "gold" : "placeholder"}>
              {office.presenceType}
            </Badge>
          </div>

          <p className="type-small text-[var(--text-muted)]">
            {office.description}
          </p>

          <dl className="mt-5 space-y-3 border-t border-[var(--border)] pt-4 text-[14px]">
            <div>
              <dt className="font-semibold text-[var(--navy-900)]">Address</dt>
              <dd className="text-[var(--text-muted)]">{office.address}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <dt className="font-semibold text-[var(--navy-900)]">Phone</dt>
                <dd className="font-mono text-[13px] text-[var(--text-muted)]">
                  {office.phone}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--navy-900)]">Email</dt>
                <dd className="text-[var(--navy-700)] break-all">
                  <a href={`mailto:${office.email}`} className="hover:underline">
                    {office.email}
                  </a>
                </dd>
              </div>
            </div>
            <div>
              <dt className="font-semibold text-[var(--navy-900)]">Hours</dt>
              <dd className="text-[var(--text-muted)]">{office.hours}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 border-t border-[var(--border)] pt-4">
          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--navy-900)] border-b border-[var(--gold-500)] pb-0.5 hover:text-[var(--gold-700)] transition-colors"
          >
            <MapPin className="h-4 w-4 stroke-[1.5] text-[var(--gold-700)]" aria-hidden="true" />
            <span>Get directions ({office.city})</span>
          </a>
        </div>
      </div>
    </article>
  );
}

/**
 * DownloadCard with FTI diagonal-corner button style.
 */
export function DownloadCard({
  title,
  description,
  fileLabel,
  href,
  isPlaceholder = false,
  onDownload,
}: {
  title: string;
  description: string;
  fileLabel: string;
  href: string;
  isPlaceholder?: boolean;
  onDownload?: () => void;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-500 hover:border-[var(--gold-500)]">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="type-eyebrow text-[var(--gold-700)]">
            Corporate Literature
          </span>
          {isPlaceholder ? (
            <Badge variant="placeholder">Draft Placeholder Document</Badge>
          ) : null}
        </div>
        <h3 className="type-h3 mt-2 text-[var(--navy-900)]">{title}</h3>
        <p className="type-small mt-2 text-[var(--text-muted)] pbo-reading">
          {description}
        </p>
      </div>
      <a
        href={href}
        download
        onClick={onDownload}
        className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-tl-[10px] rounded-br-[10px] rounded-tr-none rounded-bl-none border border-[var(--navy-900)] bg-[var(--navy-900)] px-6 text-[14px] font-semibold text-[var(--ivory-50)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[10px] hover:rounded-bl-[10px] hover:bg-transparent hover:text-[var(--navy-900)]"
      >
        <Download className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
        <span>{fileLabel}</span>
      </a>
    </div>
  );
}
