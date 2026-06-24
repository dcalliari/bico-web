import { Zap, MapPin, ArrowUpDown } from "lucide-react";

import {
  DEFAULT_JOB_CITY_ID,
  JOB_CITIES,
  JOB_SORT,
  JOB_SORT_OPTIONS,
  type JobCityId,
  type JobSort,
} from "@/lib/constants/job-filters";

interface HeroSectionProps {
  selectedCityId: JobCityId;
  onCityChange: (cityId: JobCityId) => void;
  sortBy: JobSort;
  onSortChange: (sort: JobSort) => void;
}

const selectClassName =
  "text-xs font-medium text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-[#334155] border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#1E293B] px-3 py-2 rounded-lg transition-colors shadow-sm dark:shadow-none outline-none focus-visible:ring-1 focus-visible:ring-orange-500/50";

export function HeroSection({
  selectedCityId,
  onCityChange,
  sortBy,
  onSortChange,
}: HeroSectionProps) {
  return (
    <section className="container mx-auto px-4 mt-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 mt-2 gap-4">
        <div className="flex items-start gap-2">
          <Zap className="text-blue-500 fill-blue-500 mt-1" size={24} />
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors">
              Encontre Trabalho Rápido
            </h2>
            <p className="text-slate-500 dark:text-gray-400 text-sm mt-0.5 transition-colors">
              Serviços próximos a você
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2">
            <ArrowUpDown size={14} className="text-slate-400 dark:text-gray-500" />
            <select
              value={sortBy}
              onChange={(event) => onSortChange(event.target.value as JobSort)}
              className={selectClassName}
              aria-label="Ordenar vagas"
            >
              {JOB_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2">
            <MapPin size={14} className="text-slate-400 dark:text-gray-500" />
            <select
              value={selectedCityId}
              onChange={(event) => onCityChange(Number(event.target.value) as JobCityId)}
              className={selectClassName}
              aria-label="Filtrar por cidade"
            >
              {JOB_CITIES.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </section>
  );
}

export { DEFAULT_JOB_CITY_ID, JOB_SORT };
