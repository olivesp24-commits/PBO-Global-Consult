"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { LEADERSHIP_TEAM } from "@/content/leadership";
import type { LeaderProfile } from "@/content/types";
import { LeaderCard } from "@/components/ui/Cards";
import { SectionHeader } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";

export function LeadershipSection() {
  const [activeLeader, setActiveLeader] = useState<LeaderProfile | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveLeader(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="leadership"
      className="bg-[var(--ivory-50)] pbo-section border-t border-[var(--border)]"
    >
      <div className="pbo-container">
        <Reveal>
          <SectionHeader
            eyebrow="Executive Leadership & Partners"
            title="Direct advisory led by experienced operators."
            description="Unlike conventional consultancies that delegate client mandates to junior analysts, PBO engagements are directly architected and executed by seasoned managing directors with proven P&L accountability."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {LEADERSHIP_TEAM.map((leader, idx) => (
            <Reveal key={leader.slug} delay={idx * 0.08}>
              <LeaderCard
                leader={leader}
                onSelect={(l) => setActiveLeader(l)}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Leader Detail Modal */}
      {activeLeader ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLeader.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--navy-950)]/85 p-4"
        >
          <div className="w-full max-w-2xl rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-8 text-[var(--ink-900)]">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div>
                <p className="type-eyebrow text-[var(--gold-700)]">
                  {activeLeader.role}
                </p>
                <h3 className="type-h2 mt-2 text-[var(--navy-900)]">
                  {activeLeader.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveLeader(null)}
                aria-label="Close executive profile"
                className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--border)] text-[var(--navy-900)] hover:border-[var(--navy-900)] cursor-pointer"
              >
                <X className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="type-eyebrow text-[var(--navy-900)]">
                  Competencies & Credentials
                </p>
                <ul className="mt-2 space-y-1">
                  {activeLeader.qualifications.map((q) => (
                    <li
                      key={q}
                      className="font-mono text-[13px] text-[var(--ink-600)]"
                    >
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-[var(--border)] pt-4 space-y-3">
                {activeLeader.fullBio.map((p, idx) => (
                  <p key={idx} className="type-body text-[var(--text-muted)]">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
