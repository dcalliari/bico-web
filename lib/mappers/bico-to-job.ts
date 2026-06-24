import type { Job } from "@/types";

import type { ListBicosDto } from "@/lib/api/client";

const DEFAULT_JOB_USER = "Cliente";
const DEFAULT_JOB_RATING = 4.9;
const DEFAULT_JOB_TRANSPORT = 0;
const DEFAULT_JOB_SERVICE_VALUE_FALLBACK = 0;
const DEFAULT_JOB_PLATFORM_TAX_FALLBACK = 0;

export function mapBicoToJob(bico: ListBicosDto): Job {
  const date = new Date(bico.dataHoraServico);
  const horario = Number.isNaN(date.getTime())
    ? bico.dataHoraServico
    : date.toLocaleString("pt-BR");

  return {
    id: bico.id,
    tipo: bico.name,
    categoria: bico.bicosFilter,
    valor: bico.price,
    bairro: bico.cidadeName,
    distancia: "",
    horario,
    descricaoCurta: bico.description,
    descricaoLonga: bico.description,
    usuario: DEFAULT_JOB_USER,
    avaliacao: DEFAULT_JOB_RATING,
    transporte: DEFAULT_JOB_TRANSPORT,
    valorservico: DEFAULT_JOB_SERVICE_VALUE_FALLBACK || bico.price,
    taxaplataforma: DEFAULT_JOB_PLATFORM_TAX_FALLBACK,
  };
}

