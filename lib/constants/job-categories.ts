import type { BicosFilter } from "@/types/job";

export const BICOS_FILTER = {
  FAXINA: "FAXINA",
  ENTREGAS: "ENTREGAS",
  MANUTENCAO: "MANUTENCAO",
  TI: "TI",
  EVENTOS: "EVENTOS",
  OUTROS: "OUTROS",
} as const;

export interface JobCategoryItem {
  value: BicosFilter;
  label: string;
  emoji: string;
}

export const JOB_CATEGORIES: JobCategoryItem[] = [
  { value: BICOS_FILTER.FAXINA, label: "Faxina", emoji: "🧹" },
  { value: BICOS_FILTER.ENTREGAS, label: "Entregas", emoji: "📦" },
  { value: BICOS_FILTER.MANUTENCAO, label: "Manutenção", emoji: "🔧" },
  { value: BICOS_FILTER.TI, label: "TI", emoji: "💻" },
  { value: BICOS_FILTER.EVENTOS, label: "Eventos", emoji: "🎉" },
  { value: BICOS_FILTER.OUTROS, label: "Outros", emoji: "📋" },
];
