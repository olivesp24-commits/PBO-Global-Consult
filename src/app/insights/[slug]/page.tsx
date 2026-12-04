import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTABand } from "@/components/sections/CTABand";
import { HeroImage } from "@/components/sections/HeroImage";
import { ShareArticleBar } from "@/components/sections/ShareArticleBar";
import { ButtonLink } from "@/components/ui/Button";
import { DownloadCard, InsightCard } from "@/components/ui/Cards";
import { Badge, Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { getInsightBySlug, INSIGHTS } from "@/content/insights";
import { SITE_CONFIG } from "@/content/site";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  return INSIGHTS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);
  if (!insight) return {};
  return {
    title: insight.seo.title,
    description: insight.seo.description,
    openGraph: {
      title: insight.seo.title,
      description: insight.seo.description,
      type: "article",
    },
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);
  if (!insight) notFound();

  const related = INSIGHTS.filter((i) => i.slug !== insight.slug).slice(0, 2);
  const articleUrl = `${SITE_CONFIG.url}/insights/${insight.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.excerpt,
    datePublished: insight.publishedAt,
    author: {
      "@type": "Organization",
      name: insight.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <HeroImage
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: insight.category },
        ]}
        eyebrow={`${insight.category} · ${insight.readTime}`}
        title={insight.title}
        description={insight.excerpt}
        imageSrc={insight.imageSrc}
        imageAlt={insight.imageAlt}
      />

      {/* FTI `single-post` 2-Column Right-Sidebar Pattern */}
      <article className="bg-[var(--ivory-50)] pbo-section border-b border-[var(--border)]">
        <div className="pbo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Article Body (Left 8 Columns) */}
            <div className="lg:col-span-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
                <div>
                  <p className="type-h4 text-[var(--navy-900)]">
                    {insight.author}
                  </p>
                  <p className="type-small text-[var(--text-muted)]">
                    {insight.authorRole} · Published{" "}
                    <time dateTime={insight.publishedAt}>
                      {formatDate(insight.publishedAt)}
                    </time>
                  </p>
                </div>
                <ShareArticleBar title={insight.title} url={articleUrl} />
              </div>

              <Reveal>
                <div className="relative mt-8 aspect-[16/9] mx-auto rounded-[10px] border border-[var(--border)] bg-[var(--navy-900)] overflow-hidden">
                  <Image
                    src={insight.imageSrc}
                    alt={insight.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 760px"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
              </Reveal>

              <div className="mt-10 space-y-6">
                {insight.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="type-body-lg text-[var(--ink-900)] pbo-reading"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {insight.pdfAvailable ? (
                <div className="mt-12">
                  <DownloadCard
                    title={`${insight.title} (Full Briefing Edition)`}
                    description={
                      insight.pdfGated
                        ? "Executive briefing edition prepared for institutional leaders."
                        : "Open-access briefing document for executive teams and boards."
                    }
                    fileLabel="Download Briefing Copy"
                    href={`/downloads/${SITE_CONFIG.companyProfile.fileName}`}
                  />
                </div>
              ) : null}
            </div>

            {/* FTI Sticky Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-[10px] border-l-2 border-l-[var(--gold-500)] border border-[var(--border)] bg-[var(--surface)] p-7">
                <Eyebrow>Executive Takeaways</Eyebrow>
                <ul className="mt-4 space-y-3">
                  {insight.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="type-small flex items-start gap-2.5 text-[var(--ink-900)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--gold-700)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7">
                <Eyebrow>Topics Covered</Eyebrow>
                <div className="mt-4 flex flex-wrap gap-2">
                  {insight.tags.map((tag) => (
                    <Badge key={tag} variant="neutral">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-900)] p-7 text-[var(--ivory-50)]">
                <Eyebrow inverse>Advisory Briefing</Eyebrow>
                <h3 className="type-h3 mt-2 text-[var(--ivory-50)]">
                  Explore how this applies to your organisation
                </h3>
                <p className="type-small mt-3 text-[var(--text-inverse-muted)]">
                  Request a private executive briefing with our practice leads.
                </p>
                <ButtonLink
                  href="/book-consultation"
                  variant="primary"
                  size="md"
                  className="mt-6 w-full"
                  withArrow
                >
                  Book a Consultation
                </ButtonLink>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* Related Publications */}
      <section className="bg-[var(--surface)] pbo-section">
        <div className="pbo-container">
          <div className="flex items-end justify-between border-b border-[var(--border)] pb-6 mb-10">
            <div>
              <Eyebrow>Continue Reading</Eyebrow>
              <h2 className="type-h2 mt-2 text-[var(--navy-900)]">
                Related Insights & Publications
              </h2>
            </div>
            <Link
              href="/insights"
              className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--navy-900)] border-b border-[var(--gold-500)] pb-0.5"
            >
              All Insights →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {related.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 0.08}>
                <InsightCard insight={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
