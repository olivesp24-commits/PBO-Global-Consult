import Image from "next/image";
import { SectionHeader } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CLIENT_ORGANISATIONS } from "@/content/clients";

export function ClientLogosSection({
  background = "surface",
}: {
  background?: "surface" | "ivory";
}) {
  return (
    <section
      id="client-portfolio"
      className={
        background === "ivory"
          ? "bg-[var(--ivory-50)] pbo-section border-t border-[var(--border)]"
          : "bg-[var(--surface)] pbo-section border-t border-[var(--border)]"
      }
    >
      <div className="pbo-container">
        <Reveal>
          <SectionHeader
            eyebrow="Selected Client Portfolio"
            title="Organisations We Have Worked With"
            description="Selected businesses and corporate institutions across consulting, energy, real estate, facility operations, technical services, hospitality, and retail advised by PBO Global Consults."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CLIENT_ORGANISATIONS.map((client, idx) => (
            <Reveal key={client.id} delay={(idx % 3) * 0.06}>
              <article
                className={
                  background === "ivory"
                    ? "flex h-full flex-col justify-between rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold-500)] hover:shadow-md"
                    : "flex h-full flex-col justify-between rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold-500)] hover:shadow-md"
                }
              >
                <div className="relative h-40 w-full overflow-hidden rounded-[8px] border border-[var(--border)]/70 bg-white">
                  <Image
                    src={client.logoSrc}
                    alt={client.logoAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                    className="object-contain p-3"
                  />
                </div>

                <div className="mt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gold-700)]">
                    {client.sector}
                  </p>
                  <h3 className="type-h4 mt-1.5 text-[var(--navy-900)]">
                    {client.name}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
