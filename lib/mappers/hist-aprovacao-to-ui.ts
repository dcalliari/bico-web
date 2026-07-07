import type { HistAprovacaoDto } from "@/lib/api/client";
import { backendEnumToCode, formatBackendEnum } from "@/lib/mappers/backend-enum";
import { formatBackendDate, parseBackendDate } from "@/lib/utils/backend-date";
import {
  HIST_APROVACAO_DECISAO,
  type HistAprovacaoDecisao,
  type HistAprovacaoStep,
} from "@/types/candidaturas";

/**
 * A API serializa a decisão como `{codigo, descricao}` com códigos curtos
 * (A, R, P, N2, N3, D); nomes completos são aceitos por robustez com mocks.
 */
function mapDecisao(value: HistAprovacaoDto["decisao"]): HistAprovacaoDecisao {
  switch (backendEnumToCode(value).toUpperCase()) {
    case "A":
    case "APROVADO":
      return HIST_APROVACAO_DECISAO.APROVADA;
    case "R":
    case "REJEITADO":
    case "REPROVADO":
      return HIST_APROVACAO_DECISAO.REJEITADA;
    case "D":
    case "DEVOLVIDO":
      return HIST_APROVACAO_DECISAO.DEVOLVIDA;
    case "N2":
    case "AGUARDANDO_N2":
      return HIST_APROVACAO_DECISAO.AGUARDANDO_N2;
    case "N3":
    case "AGUARDANDO_N3":
      return HIST_APROVACAO_DECISAO.AGUARDANDO_N3;
    case "CRIADA":
    case "SOLICITADA":
      return HIST_APROVACAO_DECISAO.CRIADA;
    default:
      return HIST_APROVACAO_DECISAO.PENDENTE;
  }
}

function stepDate(dto: HistAprovacaoDto): string | undefined {
  return dto.dataAprovacao ?? dto.data;
}

function toTimestamp(data?: string): number {
  return parseBackendDate(data)?.getTime() ?? 0;
}

/** Converte a trilha de auditoria em passos de UI ordenados cronologicamente. */
export function mapHistAprovacaoToUi(dtos: HistAprovacaoDto[]): HistAprovacaoStep[] {
  return [...dtos]
    // Desempate por id: passos criados no mesmo instante mantêm a ordem real.
    .sort((a, b) => {
      const diff = toTimestamp(stepDate(a)) - toTimestamp(stepDate(b));
      return diff !== 0 ? diff : (a.id ?? 0) - (b.id ?? 0);
    })
    .map((dto, index) => {
      const nivel = formatBackendEnum(dto.nivel).trim();
      const autor = dto.autor?.trim();
      const motivo = dto.motivo?.trim();
      const data = stepDate(dto);

      return {
        id: String(dto.id ?? `${index}-${data ?? ""}`),
        decisao: mapDecisao(dto.decisao),
        autor: autor && autor.length > 0 ? autor : undefined,
        nivel: nivel.length > 0 ? nivel : undefined,
        dataLabel: data ? formatBackendDate(data) : "Data não informada",
        timestamp: toTimestamp(data),
        motivo: motivo && motivo.length > 0 ? motivo : undefined,
      } satisfies HistAprovacaoStep;
    });
}
