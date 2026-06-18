/**
 * Represents a job listing ("bico") in the platform.
 *
 * This interface defines the shape of job data used throughout the app.
 * Having a centralized type ensures consistency and enables TypeScript
 * to catch errors when accessing job properties.
 */
export const BICOS_FILTER = {
  FAXINA: "FAXINA",
  ENTREGAS: "ENTREGAS",
  MANUTENCAO: "MANUTENCAO",
  TI: "TI",
  EVENTOS: "EVENTOS",
  OUTROS: "OUTROS",
} as const;

export type BicosFilter = (typeof BICOS_FILTER)[keyof typeof BICOS_FILTER];

export interface Job {
  id: number;
  taxaplataforma: number;
  tipo: string;
  categoria: BicosFilter;
  valor: number;
  bairro: string;
  distancia: string;
  horario: string;
  descricaoCurta: string;
  descricaoLonga: string;
  usuario: string;
  avaliacao: number;
  transporte: number;
  valorservico: number;
}
