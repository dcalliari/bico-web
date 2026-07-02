import type { HistAprovacaoDto } from "@/lib/api/client";

function daysAgoIso(days: number, hour = 10): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
}

/**
 * Trilha de auditoria fake no MESMO formato do backend (`HistAprovacaoDto`).
 * Consumida pelo mesmo mapper/hook da API real — trocar mock por API não exige
 * mudança em mapper, hook ou UI. Cobre todos os tipos de passo (solicitação,
 * aprovação intermediária, devolução e aprovação final).
 */
export function getMockHistoricoCandidatura(id: number): HistAprovacaoDto[] {
  const base = id * 100;

  return [
    {
      id: base + 1,
      nivel: "N1",
      decisao: "SOLICITADA",
      autor: "Você",
      data: daysAgoIso(6, 9),
    },
    {
      id: base + 2,
      nivel: "N1",
      decisao: "APROVADO",
      autor: "Marina Alves (N1)",
      data: daysAgoIso(5, 14),
    },
    {
      id: base + 3,
      nivel: "N2",
      decisao: "DEVOLVIDO",
      autor: "Carlos Nunes (N2)",
      data: daysAgoIso(4, 11),
      motivo: "Faltou anexar o comprovante de disponibilidade no período solicitado.",
    },
    {
      id: base + 4,
      nivel: "N2",
      decisao: "APROVADO",
      autor: "Carlos Nunes (N2)",
      data: daysAgoIso(2, 16),
    },
    {
      id: base + 5,
      nivel: "N3",
      decisao: "APROVADO",
      autor: "Patrícia Lima (N3)",
      data: daysAgoIso(1, 10),
      motivo: "Aprovação final concedida.",
    },
  ];
}
