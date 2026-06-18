import { BICOS_FILTER, type BicosFilter } from "@/types/job";
import type { Job } from "@/types";

export function inferBicosFilterFromTipo(tipo: string): BicosFilter {
  const normalized = tipo.toLowerCase();

  if (normalized.includes("faxina") || normalized.includes("limpeza")) {
    return BICOS_FILTER.FAXINA;
  }
  if (normalized.includes("entreg")) {
    return BICOS_FILTER.ENTREGAS;
  }
  if (
    normalized.includes("manuten") ||
    normalized.includes("eletric") ||
    normalized.includes("ar-condicionado") ||
    normalized.includes("piscina")
  ) {
    return BICOS_FILTER.MANUTENCAO;
  }
  if (normalized.includes("ti") || normalized.includes("program") || normalized.includes("suporte")) {
    return BICOS_FILTER.TI;
  }
  if (
    normalized.includes("evento") ||
    normalized.includes("recepcion") ||
    normalized.includes("garçom") ||
    normalized.includes("bartender") ||
    normalized.includes("fotógrafo")
  ) {
    return BICOS_FILTER.EVENTOS;
  }

  return BICOS_FILTER.OUTROS;
}

export function withInferredCategory(job: Omit<Job, "categoria">): Job {
  return {
    ...job,
    categoria: inferBicosFilterFromTipo(job.tipo),
  };
}
