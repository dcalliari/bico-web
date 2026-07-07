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

  it("desempata pela ordem de criação (id) quando as datas coincidem", () => {
    const dtos: HistAprovacaoDto[] = [
      { id: 3, decisao: "APROVADO", dataAprovacao: "01/07/2026 10:00:00" },
      { id: 1, decisao: "PENDENTE", dataAprovacao: "01/07/2026 10:00:00" },
      { id: 2, decisao: { codigo: "N2" }, dataAprovacao: "01/07/2026 10:00:00" },
    ];

    const steps = mapHistAprovacaoToUi(dtos);

    expect(steps.map((s) => s.id)).toEqual(["1", "2", "3"]);
  });

  it("mapeia os códigos curtos serializados pela API ({codigo, descricao})", () => {
    const dtos: HistAprovacaoDto[] = [
      { id: 1, decisao: { codigo: "P", descricao: "Pendente" }, dataAprovacao: "01/07/2026 08:00:00" },
      { id: 2, decisao: { codigo: "N2", descricao: "Aguardando N2" }, dataAprovacao: "01/07/2026 09:00:00" },
      { id: 3, decisao: { codigo: "N3", descricao: "Aguardando N3" }, dataAprovacao: "01/07/2026 10:00:00" },
      { id: 4, decisao: { codigo: "D", descricao: "Devolvido" }, dataAprovacao: "01/07/2026 11:00:00" },
      { id: 5, decisao: { codigo: "A", descricao: "Aprovado" }, dataAprovacao: "01/07/2026 12:00:00" },
      { id: 6, decisao: { codigo: "R", descricao: "Rejeitado" }, dataAprovacao: "01/07/2026 13:00:00" },
    ];

    const steps = mapHistAprovacaoToUi(dtos);

    expect(steps.map((s) => s.decisao)).toEqual([
      HIST_APROVACAO_DECISAO.PENDENTE,
      HIST_APROVACAO_DECISAO.AGUARDANDO_N2,
      HIST_APROVACAO_DECISAO.AGUARDANDO_N3,
      HIST_APROVACAO_DECISAO.DEVOLVIDA,
      HIST_APROVACAO_DECISAO.APROVADA,
      HIST_APROVACAO_DECISAO.REJEITADA,
    ]);
  });

  it("mapeia nomes completos usados pelos mocks", () => {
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
      HIST_APROVACAO_DECISAO.AGUARDANDO_N2,
      HIST_APROVACAO_DECISAO.CRIADA,
    ]);
  });

  it("interpreta a data no formato dd/MM/yyyy HH:mm:ss do backend", () => {
    const steps = mapHistAprovacaoToUi([
      { id: 1, decisao: { codigo: "A" }, dataAprovacao: "05/07/2026 14:30:00" },
    ]);

    expect(steps[0].timestamp).toBe(new Date(2026, 6, 5, 14, 30, 0).getTime());
    expect(steps[0].dataLabel).toContain("05/07/2026");
  });

  it("omite autor e motivo vazios", () => {
    const steps = mapHistAprovacaoToUi([
      { decisao: "APROVADO", autor: "  ", motivo: "   ", data: "2026-01-01T00:00:00Z" },
    ]);

    expect(steps[0].autor).toBeUndefined();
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
