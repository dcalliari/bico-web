import type { JobSort } from "@/lib/constants/job-filters";
import { JOB_SORT } from "@/lib/constants/job-filters";
import type { BicosFilter } from "@/types/job";
import type { Job } from "@/types";

export function filterJobsByCategory(jobs: Job[], category: BicosFilter | null): Job[] {
  if (!category) return jobs;
  return jobs.filter((job) => job.categoria === category);
}

export function filterJobsByCity(jobs: Job[], city: string): Job[] {
  const term = city.trim().toLowerCase();
  if (!term) return jobs;

  return jobs.filter((job) => job.bairro.toLowerCase().includes(term));
}

export function filterJobsBySearch(jobs: Job[], query: string): Job[] {
  const terms = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (terms.length === 0) return jobs;

  return jobs.filter((job) => {
    const searchableText = [
      job.tipo,
      job.bairro,
      job.descricaoCurta,
      job.descricaoLonga,
      job.usuario,
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((term) => searchableText.includes(term));
  });
}

export function sortJobs(jobs: Job[], sortBy: JobSort): Job[] {
  const sorted = [...jobs];

  switch (sortBy) {
    case JOB_SORT.PRICE_ASC:
      return sorted.sort((a, b) => a.valor - b.valor);
    case JOB_SORT.PRICE_DESC:
      return sorted.sort((a, b) => b.valor - a.valor);
    case JOB_SORT.NAME_ASC:
      return sorted.sort((a, b) => a.tipo.localeCompare(b.tipo, "pt-BR"));
    case JOB_SORT.RECENT:
    default:
      return sorted.sort((a, b) => b.id - a.id);
  }
}
