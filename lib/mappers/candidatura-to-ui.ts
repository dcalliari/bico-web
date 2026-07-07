import { CANDIDATURA_STATUS, type Candidatura } from "@/types/candidaturas";

import type { BackendCandidaturaStatus, CandidaturasDto } from "@/lib/api/client";
import { backendEnumToCode } from "@/lib/mappers/backend-enum";

const DEFAULT_BAIRRO = "Belém, PA";

function mapBackendStatusToUi(status: CandidaturasDto["status"]) {
  const code = backendEnumToCode(status) as BackendCandidaturaStatus;
  switch (code) {
    case "APROVADO":
      return CANDIDATURA_STATUS.APROVADO;
    case "REJEITADO":
      return CANDIDATURA_STATUS.REPROVADO;
    case "PENDENTE":
      return CANDIDATURA_STATUS.PENDENTE;
    case "AGUARDANDO_N2":
    case "AGUARDANDO_N3":
      return CANDIDATURA_STATUS.EM_ANDAMENTO;
    case "DEVOLVIDO":
      return CANDIDATURA_STATUS.DEVOLVIDO;
    default:
      return CANDIDATURA_STATUS.PENDENTE;
  }
}

function formatBackendDate(dateTime: string): string {
  const date = new Date(dateTime);
  if (Number.isNaN(date.getTime())) return dateTime;
  return date.toLocaleString("pt-BR");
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
