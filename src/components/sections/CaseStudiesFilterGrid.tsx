"use client";

import { useMemo, useState } from "react";
import type { CaseStudyItem } from "@/content/types";
import { SERVICES } from "@/content/services";
import { CaseStudyCard } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function CaseStudiesFilterGrid({
  studies,
}: {
  studies: CaseStudyItem[];
}) {
  const [sectorFilter, setSectorFilter] = useState("all");
  const [serviceFilter, setServiceFilter] = useState("all");

  const sectors = useMemo(
    () => Array.from(new Set(studies.map((s) => s.sector))),
    [studies]
  );

  const filtered = useMemo(() => {
    return studies.filter((study) => {
      const matchSector =
        sectorFilter === "all" || study.sector === sectorFilter;
      const matchService =
        serviceFilter === "all" || study.serviceSlugs.includes(serviceFilter as never);
      return matchSector && matchService;
    });
  }, [studies, sectorFilter, serviceFilter]);

  return (
    <div>
      {/* Filter Bar */}
      <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-6 mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="cs-sector-filter"
            className="block type-eyebrow text-[var(--gold-700)] mb-2"
          >
            Filter by Sector
          </label>
          <select
            id="cs-sector-filter"
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
            className="w-full min-h-[48px] rounded-[2px] border border-[var(--border)] bg-[var(--ivory-50)] px-4 text-[15px] text-[var(--ink-900)]"
          >
            <option value="all">All Sectors</option>
            {sectors.map((sec) => (
              <option key={sec} value={sec}>
                {sec}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="cs-service-filter"
            className="block type-eyebrow text-[var(--gold-700)] mb-2"
          >
            Filter by Advisory Practice
          </label>
          <select
            id="cs-service-filter"
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="w-full min-h-[48px] rounded-[2px] border border-[var(--border)] bg-[var(--ivory-50)] px-4 text-[15px] text-[var(--ink-900)]"
          >
            <option value="all">All Nine Practices</option>
            {SERVICES.map((srv) => (
              <option key={srv.slug} value={srv.slug}>
                {srv.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <p className="type-h3 text-[var(--navy-900)]">
            No case study templates match those filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSectorFilter("all");
              setServiceFilter("all");
            }}
            className={cn(
              "mt-4 min-h-[44px] border border-[var(--navy-900)] px-5 text-[14px] font-medium text-[var(--navy-900)] hover:bg-[var(--navy-900)] hover:text-[var(--ivory-50)] cursor-pointer"
            )}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((study, idx) => (
            <Reveal key={study.slug} delay={(idx % 2) * 0.08}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
