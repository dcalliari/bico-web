import type { HistAprovacaoDto } from "@/lib/api/client";
import { backendEnumToCode, formatBackendEnum } from "@/lib/mappers/backend-enum";
import {
  HIST_APROVACAO_DECISAO,
  type HistAprovacaoDecisao,
  type HistAprovacaoStep,
} from "@/types/candidaturas";

function mapDecisao(value: HistAprovacaoDto["decisao"]): HistAprovacaoDecisao {
  const code = backendEnumToCode(value).toUpperCase();

  if (code.includes("REJEIT") || code.includes("REPROV") || code.includes("NEGAD") || code.includes("RECUS")) {
    return HIST_APROVACAO_DECISAO.REJEITADA;
  }
  if (code.includes("DEVOLV") || code.includes("RETORN")) {
    return HIST_APROVACAO_DECISAO.DEVOLVIDA;
  }
  if (code.includes("APROV")) {
    return HIST_APROVACAO_DECISAO.APROVADA;
  }
  if (code.includes("CRIA") || code.includes("SOLICIT") || code.includes("CANDIDAT") || code.includes("ABERT")) {
    return HIST_APROVACAO_DECISAO.CRIADA;
  }
  return HIST_APROVACAO_DECISAO.PENDENTE;
}

function toTimestamp(data?: string): number {
  if (!data) return 0;
  const time = new Date(data).getTime();
  return Number.isNaN(time) ? 0 : time;
}

function formatData(data?: string): string {
  if (!data) return "Data não informada";
  const date = new Date(data);
  return Number.isNaN(date.getTime()) ? data : date.toLocaleString("pt-BR");
}

/** Converte a trilha de auditoria em passos de UI ordenados cronologicamente. */
export function mapHistAprovacaoToUi(dtos: HistAprovacaoDto[]): HistAprovacaoStep[] {
  return dtos
    .map((dto, index) => {
      const nivel = formatBackendEnum(dto.nivel).trim();
      const autor = dto.autor?.trim();
      const motivo = dto.motivo?.trim();

      return {
        id: String(dto.id ?? `${index}-${dto.data ?? ""}`),
        decisao: mapDecisao(dto.decisao),
        autor: autor && autor.length > 0 ? autor : "Sistema",
        nivel: nivel.length > 0 ? nivel : undefined,
        dataLabel: formatData(dto.data),
        timestamp: toTimestamp(dto.data),
        motivo: motivo && motivo.length > 0 ? motivo : undefined,
      } satisfies HistAprovacaoStep;
    })
    .sort((a, b) => a.timestamp - b.timestamp);
}
