export const CANDIDATURA_STATUS = {
  APROVADO: "aprovado",
  REPROVADO: "reprovado",
  PENDENTE: "pendente",
  EM_ANDAMENTO: "em_andamento",
  DEVOLVIDO: "devolvido",
} as const;

export type CandidaturaStatus =
  (typeof CANDIDATURA_STATUS)[keyof typeof CANDIDATURA_STATUS];

export interface Candidatura {
  id: number;
  vaga: string;
  empresa: string;
  bairro: string;
  valor: number;
  data: string;
  status: CandidaturaStatus;
  motivo?: string;
  avaliacao?: number;
}

export const CANDIDATURA_FILTER_ALL = "todas" as const;

export type CandidaturaFilter = CandidaturaStatus | typeof CANDIDATURA_FILTER_ALL;

export const HIST_APROVACAO_DECISAO = {
  CRIADA: "criada",
  APROVADA: "aprovada",
  DEVOLVIDA: "devolvida",
  REJEITADA: "rejeitada",
  PENDENTE: "pendente",
} as const;

export type HistAprovacaoDecisao =
  (typeof HIST_APROVACAO_DECISAO)[keyof typeof HIST_APROVACAO_DECISAO];

export interface HistAprovacaoStep {
  id: string;
  decisao: HistAprovacaoDecisao;
  autor: string;
  nivel?: string;
  dataLabel: string;
  timestamp: number;
  motivo?: string;
}
