import Image from "next/image";
import type { BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Inner-page 100svh editorial hero with centered heading, gold rule, and subcopy.
 */
export function HeroImage({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt = "",
  imagePosition = "center",
}: {
  breadcrumbs?: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  imagePosition?: "center" | "upper";
}) {
  return (
    <section className="relative isolate min-h-[100svh] flex items-center justify-center bg-[var(--navy-950)] text-[var(--ivory-50)] overflow-hidden pt-32 pb-20 border-b border-[var(--border-inverse)]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className={`-z-20 object-cover opacity-45 ${
          imagePosition === "upper" ? "object-[50%_20%]" : "object-center"
        }`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#050E21]/85 via-[#050E21]/75 to-[#050E21]/92"
      />

      <div className="pbo-container relative z-10 w-full text-center flex flex-col items-center">
        <Reveal delay={0.05} className="max-w-4xl mx-auto">
          {eyebrow ? <Eyebrow inverse>{eyebrow}</Eyebrow> : null}
          <h1
            className={`type-h1 text-[var(--ivory-50)] ${eyebrow ? "mt-4" : ""}`}
          >
            {title}
          </h1>
          <div
            aria-hidden="true"
            className="mx-auto mt-7 h-[2px] w-20 bg-[var(--gold-500)]"
          />
          <p className="type-body-lg mx-auto mt-7 text-[var(--text-inverse-muted)] pbo-reading">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
