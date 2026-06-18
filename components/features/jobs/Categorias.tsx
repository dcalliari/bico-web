"use client";

import { JOB_CATEGORIES } from "@/lib/constants/job-categories";
import type { BicosFilter } from "@/types/job";

interface CategoriasProps {
  activeCategory: BicosFilter | null;
  onChangeCategory: (category: BicosFilter | null) => void;
}

export function Categorias({ activeCategory, onChangeCategory }: CategoriasProps) {
  return (
    <div className="container mx-auto px-4 sticky top-[73px] md:top-[88px] z-40 bg-slate-50/80 dark:bg-[#0F172A]/80 backdrop-blur-md">
      <div className="py-6 flex gap-2 sm:gap-3 overflow-x-auto no-scrollbar items-center">
        <button
          type="button"
          onClick={() => onChangeCategory(null)}
          className={`px-5 py-2 rounded-full font-medium text-sm whitespace-nowrap transition-colors ${
            activeCategory === null
              ? "bg-[#2563EB] text-white shadow-sm shadow-blue-900/20 hover:bg-blue-700"
              : "bg-white dark:bg-[#1E293B] text-slate-600 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-[#334155] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700/30 shadow-sm dark:shadow-none"
          }`}
        >
          Todos
        </button>
        {JOB_CATEGORIES.map((category) => (
          <button
            key={category.value}
            type="button"
            onClick={() =>
              onChangeCategory(activeCategory === category.value ? null : category.value)
            }
            className={`px-5 py-2 rounded-full font-medium text-sm whitespace-nowrap transition-colors flex items-center gap-1.5 ${
              activeCategory === category.value
                ? "bg-[#2563EB] text-white shadow-sm shadow-blue-900/20 hover:bg-blue-700"
                : "bg-white dark:bg-[#1E293B] text-slate-600 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-[#334155] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700/30 shadow-sm dark:shadow-none"
            }`}
          >
            <span>{category.emoji}</span>
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
}
