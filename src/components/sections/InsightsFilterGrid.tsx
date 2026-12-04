"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { INSIGHT_CATEGORIES } from "@/content/insights";
import type { InsightItem } from "@/content/types";
import { InsightCard } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;

export function InsightsFilterGrid({ insights }: { insights: InsightItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return insights.filter((item) => {
      const catMatch =
        selectedCategory === "All" || item.category === selectedCategory;
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [insights, selectedCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div>
      {/* Search & Category Filter Bar */}
      <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-6 mb-10 space-y-5">
        <div className="relative">
          <label htmlFor="insights-search" className="sr-only">
            Search insights and publications
          </label>
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ink-600)]"
            aria-hidden="true"
          />
          <input
            id="insights-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search by topic, keyword, or practice..."
            className="w-full min-h-[48px] rounded-[2px] border border-[var(--border)] bg-[var(--ivory-50)] pl-11 pr-4 text-[15px] text-[var(--ink-900)] focus:border-[var(--focus)] focus:outline-none"
          />
        </div>

        <div
          role="group"
          aria-label="Filter publications by type"
          className="flex flex-wrap gap-2"
        >
          {["All", ...INSIGHT_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setPage(1);
              }}
              className={cn(
                "min-h-[40px] rounded-[999px] border px-4 text-[13px] font-medium transition-colors cursor-pointer",
                selectedCategory === cat
                  ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-[var(--ivory-50)]"
                  : "border-[var(--border)] bg-[var(--ivory-50)] text-[var(--ink-900)] hover:border-[var(--navy-900)]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {pageItems.length === 0 ? (
        <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <p className="type-h3 text-[var(--navy-900)]">
            No publications match your search criteria.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
              setPage(1);
            }}
            className="mt-4 min-h-[44px] border border-[var(--navy-900)] px-5 text-[14px] font-medium text-[var(--navy-900)] hover:bg-[var(--navy-900)] hover:text-[var(--ivory-50)] cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pageItems.map((item, idx) => (
            <Reveal key={item.slug} delay={(idx % 3) * 0.08}>
              <InsightCard insight={item} />
            </Reveal>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 ? (
        <nav
          aria-label="Insights pagination"
          className="mt-12 flex items-center justify-center gap-2"
        >
          {Array.from({ length: totalPages }).map((_, idx) => {
            const p = idx + 1;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setPage(p)}
                aria-current={currentPage === p ? "page" : undefined}
                className={cn(
                  "h-11 w-11 border font-mono text-[13px] cursor-pointer",
                  currentPage === p
                    ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-[var(--ivory-50)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--navy-900)]"
                )}
              >
                0{p}
              </button>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}
