"use client";

import { useState } from "react";
import { ChevronRight, Clock, MapPin } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { HistAprovacaoTimeline } from "@/components/features/candidaturas/HistAprovacaoTimeline";
import { useHistoricoCandidatura } from "@/hooks/useHistoricoCandidatura";
import { CANDIDATURA_STATUS_CONFIG } from "@/lib/constants/candidaturas";
import type { Candidatura } from "@/types/candidaturas";

interface CandidaturaDetalheDialogProps {
  candidatura: Candidatura;
}

export function CandidaturaDetalheDialog({ candidatura }: CandidaturaDetalheDialogProps) {
  const [open, setOpen] = useState(false);
  const { steps, loading, error, unavailable } = useHistoricoCandidatura(candidatura.id, open);

  const statusConfig = CANDIDATURA_STATUS_CONFIG[candidatura.status];
  const StatusIcon = statusConfig.icon;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-1 h-8 px-3.5 text-[12px] font-semibold bg-[#F97316] hover:bg-[#EA580C] text-white rounded-lg shadow-sm shadow-orange-500/20 dark:shadow-orange-900/20 group-hover:shadow-orange-500/30 transition-all">
          Detalhes
          <ChevronRight size={14} />
        </button>
      </DialogTrigger>

      <DialogContent
        className="sm:max-w-lg bg-white dark:bg-[#1E293B] border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-2xl"
      >
        <DialogHeader>
          <DialogTitle className="text-slate-900 dark:text-white text-lg">
            {candidatura.vaga}
          </DialogTitle>
          <DialogDescription className="text-slate-500 dark:text-gray-400">
            Histórico completo de tramitação da candidatura.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider ${statusConfig.colorClass} ${statusConfig.bgClass}`}
            >
              <StatusIcon size={10} />
              {statusConfig.label}
            </span>
            <span className="text-[15px] font-extrabold text-[#F97316] tracking-tight tabular-nums">
              R$ {candidatura.valor.toFixed(2)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 dark:text-gray-400">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-slate-400 dark:text-gray-500" />
              {candidatura.bairro}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-slate-400 dark:text-gray-500" />
              {candidatura.data}
            </span>
          </div>

          <div>
            <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-gray-400">
              Linha do tempo
            </h4>

            <div className="mt-3 max-h-[45vh] overflow-y-auto pr-1">
              <HistoricoContent
                loading={loading}
                error={error}
                unavailable={unavailable}
                steps={steps}
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface HistoricoContentProps {
  loading: boolean;
  error: boolean;
  unavailable: boolean;
  steps: ReturnType<typeof useHistoricoCandidatura>["steps"];
}

function HistoricoContent({ loading, error, unavailable, steps }: HistoricoContentProps) {
  if (loading) {
    return <p className="text-sm text-slate-500 dark:text-gray-400">Carregando histórico...</p>;
  }

  if (error) {
    return (
      <MessageBox>
        Não foi possível carregar o histórico. Tente novamente em instantes.
      </MessageBox>
    );
  }

  if (unavailable) {
    return (
      <MessageBox>
        O histórico de tramitação ainda não está disponível para esta candidatura.
      </MessageBox>
    );
  }

  if (steps.length === 0) {
    return <MessageBox>Nenhuma movimentação registrada ainda.</MessageBox>;
  }

  return <HistAprovacaoTimeline steps={steps} />;
}

function MessageBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/50 bg-slate-50 dark:bg-[#0F172A] p-4 text-sm text-slate-500 dark:text-gray-400">
      {children}
    </div>
  );
}
