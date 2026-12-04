import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";

export default function NotFound() {
  return (
    <section className="bg-[var(--navy-950)] text-[var(--ivory-50)] min-h-[100svh] flex items-center pt-32 pb-20">
      <div className="pbo-container">
        <div className="max-w-2xl rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-900)]/60 p-10 lg:p-14">
          <Eyebrow inverse>Error 404</Eyebrow>
          <h1 className="type-h1 mt-3 text-[var(--ivory-50)]">
            The requested page could not be located.
          </h1>
          <p className="type-body mt-4 text-[var(--text-inverse-muted)]">
            The page may have moved or its URL may have changed. Return to our
            homepage or explore our nine advisory practices.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/" variant="primary" size="md">
              Return Home
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary-inverse" size="md" withArrow>
              Explore Our Services
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
