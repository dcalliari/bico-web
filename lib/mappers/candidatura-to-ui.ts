import { CANDIDATURA_STATUS, type Candidatura } from "@/types/candidaturas";

import type { CandidaturasDto } from "@/lib/api/client";
import { backendEnumToCode } from "@/lib/mappers/backend-enum";
import { formatBackendDate } from "@/lib/utils/backend-date";

const DEFAULT_BAIRRO = "Belém, PA";

/**
 * A API serializa o status como `{codigo, descricao}` com códigos curtos
 * (P, N2, N3, A, R, D); os nomes completos são aceitos por robustez.
 */
function mapBackendStatusToUi(status: CandidaturasDto["status"]) {
  switch (backendEnumToCode(status).toUpperCase()) {
    case "A":
    case "APROVADO":
      return CANDIDATURA_STATUS.APROVADO;
    case "R":
    case "REJEITADO":
      return CANDIDATURA_STATUS.REPROVADO;
    case "D":
    case "DEVOLVIDO":
      return CANDIDATURA_STATUS.DEVOLVIDO;
    default:
      // P, N2 e N3: a candidatura segue em análise em algum nível.
      return CANDIDATURA_STATUS.PENDENTE;
  }
}

export function mapCandidaturaDtoToUi(dto: CandidaturasDto): Candidatura {
  const motivo = dto.motivo?.trim() || undefined;

  return {
    id: dto.id,
    vaga: dto.bicos,
    empresa: dto.bicos,
    bairro: DEFAULT_BAIRRO,
    valor: 0,
    data: formatBackendDate(dto.dataSolicitacao),
    status: mapBackendStatusToUi(dto.status),
    motivo,
  };
}
