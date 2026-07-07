import {
  CANDIDATURA_FILTER_ALL,
  CANDIDATURA_STATUS,
  type Candidatura,
  type CandidaturaFilter,
} from "@/types/candidaturas";

export function filterCandidaturasByTab(
  candidaturas: Candidatura[],
  filter: CandidaturaFilter
): Candidatura[] {
  switch (filter) {
    case CANDIDATURA_STATUS.APROVADO:
      return "APROVADO";
    case CANDIDATURA_STATUS.REPROVADO:
      return "REJEITADO";
    case CANDIDATURA_STATUS.PENDENTE:
      return "PENDENTE";
    case CANDIDATURA_STATUS.DEVOLVIDO:
      return "DEVOLVIDO";
    case CANDIDATURA_FILTER_ALL:
      return candidaturas;
    case CANDIDATURA_STATUS.EM_ANDAMENTO:
      return candidaturas.filter(
        (candidatura) => candidatura.status === CANDIDATURA_STATUS.EM_ANDAMENTO
      );
    case CANDIDATURA_STATUS.APROVADO:
      return candidaturas.filter(
        (candidatura) => candidatura.status === CANDIDATURA_STATUS.APROVADO
      );
    case CANDIDATURA_STATUS.PENDENTE:
      return candidaturas.filter(
        (candidatura) => candidatura.status === CANDIDATURA_STATUS.PENDENTE
      );
    case CANDIDATURA_STATUS.REPROVADO:
      return candidaturas.filter(
        (candidatura) => candidatura.status === CANDIDATURA_STATUS.REPROVADO
      );
    case CANDIDATURA_STATUS.DEVOLVIDO:
      return candidaturas.filter(
        (candidatura) => candidatura.status === CANDIDATURA_STATUS.DEVOLVIDO
      );
    default:
      return candidaturas;
  }
}
