import { CREDIBILITY_STATS, PARTNERS_AND_CERTIFICATIONS } from "@/content/site";
import { Badge, Eyebrow, PlaceholderNotice } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";

export function StatsBand() {
  return (
    <section
      aria-label="Institutional Credentials and Structure"
      className="bg-[var(--navy-900)] text-[var(--ivory-50)] pbo-section border-y border-[var(--border-inverse)]"
    >
      <div className="pbo-container">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[var(--border-inverse)] pb-8 mb-12">
            <div>
              <Eyebrow inverse>Institutional Architecture</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--ivory-50)]">
                Built on verifiable rigour, not unsubstantiated claims.
              </h2>
            </div>
            <p className="type-small max-w-md text-[var(--text-inverse-muted)]">
              Only verified structural facts and client-approved credentials are
              published. Client metrics and registrations pending written sign-off
              are explicitly flagged.
            </p>
          </div>
        </Reveal>

        {/* Stat Blocks (Mono Numerals) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-[10px] overflow-hidden bg-[var(--border-inverse)] border border-[var(--border-inverse)]">
          {CREDIBILITY_STATS.map((stat, idx) => (
            <Reveal key={stat.id} delay={idx * 0.07} className="h-full">
              <div className="h-full bg-[var(--navy-900)] p-7 lg:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gold-400)]">
                      {stat.verified ? "Verified Scope" : "Pending Sign-Off"}
                    </span>
                  </div>
                  <p
                    className={`type-stat mt-4 ${
                      stat.verified
                        ? "text-[var(--gold-500)]"
                        : "text-[var(--text-inverse-muted)]"
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p className="type-h4 mt-3 text-[var(--ivory-50)]">
                    {stat.label}
                  </p>
                </div>
                <p className="type-small mt-3 text-[var(--text-inverse-muted)]">
                  {stat.footnote}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Certifications, Registrations, Logos Placeholder Slots */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PARTNERS_AND_CERTIFICATIONS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.07} className="h-full">
              <div className="h-full rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)]/60 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold-500)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gold-400)]">
                      {item.type.replace("-", " ")}
                    </span>
                    {item.isPlaceholder ? (
                      <Badge variant="placeholder">Placeholder</Badge>
                    ) : null}
                  </div>
                  <h3 className="type-h4 mt-3 text-[var(--ivory-50)]">
                    {item.name}
                  </h3>
                  {item.referenceNumber ? (
                    <p className="font-mono text-[12px] text-[var(--gold-400)] mt-1.5">
                      {item.referenceNumber}
                    </p>
                  ) : null}
                  {item.description ? (
                    <p className="type-small mt-2 text-[var(--text-inverse-muted)]">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <PlaceholderNotice
          inverse
          label="Verification Gate"
          detail="Client logos, corporate registration numbers, and practice certifications will replace placeholder slots once PBO provides written confirmation."
          className="mt-8"
        />
      </div>
    </section>
  );
}
