"use client";

import { CANDIDATURA_FILTER_TABS } from "@/lib/constants/candidaturas";
import type { CandidaturaFilter } from "@/types/candidaturas";

interface CandidaturasFiltersProps {
  activeFilter: CandidaturaFilter;
  onChangeFilter: (filter: CandidaturaFilter) => void;
}

export function CandidaturasFilters({ activeFilter, onChangeFilter }: CandidaturasFiltersProps) {
  return (
    <div className="container mx-auto px-4 sticky top-[73px] md:top-[88px] z-40 bg-slate-50/80 dark:bg-[#0F172A]/80 backdrop-blur-md">
      <div className="flex gap-2 sm:gap-3 py-6 overflow-x-auto no-scrollbar items-center">
        {CANDIDATURA_FILTER_TABS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => onChangeFilter(value)}
            className={`px-5 py-2 rounded-full font-medium text-sm whitespace-nowrap transition-colors ${
              activeFilter === value
                ? "bg-[#2563EB] text-white shadow-sm shadow-blue-900/20 hover:bg-blue-700"
                : "bg-white dark:bg-[#1E293B] text-slate-600 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-[#334155] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700/30 shadow-sm dark:shadow-none"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
