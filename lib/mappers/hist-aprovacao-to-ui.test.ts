import type { HistAprovacaoDto } from "@/lib/api/client";
import { mapHistAprovacaoToUi } from "@/lib/mappers/hist-aprovacao-to-ui";
import { HIST_APROVACAO_DECISAO } from "@/types/candidaturas";

describe("mapHistAprovacaoToUi", () => {
  it("ordena cronologicamente (mais antigo primeiro)", () => {
    const dtos: HistAprovacaoDto[] = [
      { id: 2, decisao: "APROVADO", autor: "Ana", data: "2026-02-10T10:00:00Z" },
      { id: 1, decisao: "PENDENTE", autor: "João", data: "2026-01-01T09:00:00Z" },
      { id: 3, decisao: "REJEITADO", autor: "Bia", data: "2026-03-05T12:00:00Z" },
    ];

    const steps = mapHistAprovacaoToUi(dtos);

    expect(steps.map((s) => s.id)).toEqual(["1", "2", "3"]);
  });

  it("mapeia decisões do backend para a UI", () => {
    const dtos: HistAprovacaoDto[] = [
      { decisao: "APROVADO", data: "2026-01-01T00:00:00Z" },
      { decisao: "REPROVADO", data: "2026-01-02T00:00:00Z" },
      { decisao: "DEVOLVIDO", data: "2026-01-03T00:00:00Z" },
      { decisao: "AGUARDANDO_N2", data: "2026-01-04T00:00:00Z" },
      { decisao: { codigo: "SOLICITADA", descricao: "Solicitada" }, data: "2026-01-05T00:00:00Z" },
    ];

    const steps = mapHistAprovacaoToUi(dtos);

    expect(steps.map((s) => s.decisao)).toEqual([
      HIST_APROVACAO_DECISAO.APROVADA,
      HIST_APROVACAO_DECISAO.REJEITADA,
      HIST_APROVACAO_DECISAO.DEVOLVIDA,
      HIST_APROVACAO_DECISAO.PENDENTE,
      HIST_APROVACAO_DECISAO.CRIADA,
    ]);
  });

  it("aplica fallbacks para autor e motivo vazios", () => {
    const steps = mapHistAprovacaoToUi([
      { decisao: "APROVADO", autor: "  ", motivo: "   ", data: "2026-01-01T00:00:00Z" },
    ]);

    expect(steps[0].autor).toBe("Sistema");
    expect(steps[0].motivo).toBeUndefined();
    expect(steps[0].nivel).toBeUndefined();
  });

  it("preserva nível e motivo quando presentes", () => {
    const steps = mapHistAprovacaoToUi([
      {
        decisao: "REJEITADO",
        autor: "Carla",
        nivel: "N2",
        motivo: "Documentação incompleta",
        data: "2026-01-01T00:00:00Z",
      },
    ]);

    expect(steps[0]).toMatchObject({
      autor: "Carla",
      nivel: "N2",
      motivo: "Documentação incompleta",
      decisao: HIST_APROVACAO_DECISAO.REJEITADA,
    });
  });
});
