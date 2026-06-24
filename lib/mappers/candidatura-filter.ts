import type { BackendCandidaturaStatus } from "@/lib/api/client";
import {
  CANDIDATURA_FILTER_ALL,
  CANDIDATURA_STATUS,
  type CandidaturaFilter,
} from "@/types/candidaturas";

export function mapFilterToBackendStatus(
  filter: CandidaturaFilter
): BackendCandidaturaStatus | undefined {
  switch (filter) {
    case CANDIDATURA_STATUS.APROVADO:
      return "APROVADO";
    case CANDIDATURA_STATUS.REPROVADO:
      return "REJEITADO";
    case CANDIDATURA_STATUS.PENDENTE:
      return "PENDENTE";
    case CANDIDATURA_STATUS.EM_ANDAMENTO:
    case CANDIDATURA_FILTER_ALL:
    default:
      return undefined;
  }
}

export function shouldFilterEmAndamentoClientSide(filter: CandidaturaFilter): boolean {
  return filter === CANDIDATURA_STATUS.EM_ANDAMENTO;
}
