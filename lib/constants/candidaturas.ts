import { CheckCircle2, Clock, FileText, RotateCcw, XCircle, type LucideIcon } from "lucide-react";
import {
  CANDIDATURA_FILTER_ALL,
  CANDIDATURA_STATUS,
  HIST_APROVACAO_DECISAO,
  type CandidaturaFilter,
  type CandidaturaStatus,
  type HistAprovacaoDecisao,
} from "@/types/candidaturas";

interface StatusConfigItem {
  label: string;
  icon: LucideIcon;
  colorClass: string;
  bgClass: string;
}

export const CANDIDATURA_STATUS_CONFIG: Record<CandidaturaStatus, StatusConfigItem> = {
  [CANDIDATURA_STATUS.APROVADO]: {
    label: "APROVADO",
    icon: CheckCircle2,
    colorClass: "text-green-600 dark:text-green-500",
    bgClass: "bg-green-100 dark:bg-green-500/20",
  },
  [CANDIDATURA_STATUS.REPROVADO]: {
    label: "REPROVADO",
    icon: XCircle,
    colorClass: "text-red-600 dark:text-red-500",
    bgClass: "bg-red-100 dark:bg-red-500/20",
  },
  [CANDIDATURA_STATUS.PENDENTE]: {
    label: "EM ANÁLISE",
    icon: Clock,
    colorClass: "text-[#2563EB] dark:text-[#3B82F6]",
    bgClass: "bg-blue-100 dark:bg-blue-500/20",
  },
  [CANDIDATURA_STATUS.DEVOLVIDO]: {
    label: "DEVOLVIDO",
    icon: RotateCcw,
    colorClass: "text-amber-600 dark:text-amber-500",
    bgClass: "bg-amber-100 dark:bg-amber-500/20",
  },
};

export const HIST_APROVACAO_DECISAO_CONFIG: Record<HistAprovacaoDecisao, StatusConfigItem> = {
  [HIST_APROVACAO_DECISAO.CRIADA]: {
    label: "Solicitada",
    icon: FileText,
    colorClass: "text-[#2563EB] dark:text-[#3B82F6]",
    bgClass: "bg-blue-100 dark:bg-blue-500/20",
  },
  [HIST_APROVACAO_DECISAO.APROVADA]: {
    label: "Aprovada",
    icon: CheckCircle2,
    colorClass: "text-green-600 dark:text-green-500",
    bgClass: "bg-green-100 dark:bg-green-500/20",
  },
  [HIST_APROVACAO_DECISAO.DEVOLVIDA]: {
    label: "Devolvida",
    icon: RotateCcw,
    colorClass: "text-amber-600 dark:text-amber-500",
    bgClass: "bg-amber-100 dark:bg-amber-500/20",
  },
  [HIST_APROVACAO_DECISAO.REJEITADA]: {
    label: "Rejeitada",
    icon: XCircle,
    colorClass: "text-red-600 dark:text-red-500",
    bgClass: "bg-red-100 dark:bg-red-500/20",
  },
  [HIST_APROVACAO_DECISAO.PENDENTE]: {
    label: "Pendente",
    icon: Clock,
    colorClass: "text-slate-600 dark:text-gray-400",
    bgClass: "bg-slate-100 dark:bg-slate-700/50",
  },
  [HIST_APROVACAO_DECISAO.AGUARDANDO_N2]: {
    label: "Aguardando N2",
    icon: Clock,
    colorClass: "text-[#2563EB] dark:text-[#3B82F6]",
    bgClass: "bg-blue-100 dark:bg-blue-500/20",
  },
  [HIST_APROVACAO_DECISAO.AGUARDANDO_N3]: {
    label: "Aguardando N3",
    icon: Clock,
    colorClass: "text-[#2563EB] dark:text-[#3B82F6]",
    bgClass: "bg-blue-100 dark:bg-blue-500/20",
  },
};

export const CANDIDATURA_FILTER_TABS: ReadonlyArray<{
  label: string;
  value: CandidaturaFilter;
}> = [
  { label: "Todas", value: CANDIDATURA_FILTER_ALL },
  { label: "Em Análise", value: CANDIDATURA_STATUS.PENDENTE },
  { label: "Aprovadas", value: CANDIDATURA_STATUS.APROVADO },
  { label: "Reprovadas", value: CANDIDATURA_STATUS.REPROVADO },
  { label: "Devolvidas", value: CANDIDATURA_STATUS.DEVOLVIDO },
];
