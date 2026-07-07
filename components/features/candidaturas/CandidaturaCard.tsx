import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CANDIDATURA_STATUS_CONFIG } from "@/lib/constants/candidaturas";
import { CANDIDATURA_STATUS, type Candidatura } from "@/types/candidaturas";
import { ChevronRight, Clock, Loader2, MapPin, RotateCcw, Star } from "lucide-react";

interface CandidaturaCardProps {
  candidatura: Candidatura;
  onReenviar?: (id: number) => Promise<boolean>;
  reenviandoId?: number | null;
}

export function CandidaturaCard({ candidatura, onReenviar, reenviandoId }: CandidaturaCardProps) {
  const statusConfig = CANDIDATURA_STATUS_CONFIG[candidatura.status];
  const StatusIcon = statusConfig.icon;
  const isRejected = candidatura.status === CANDIDATURA_STATUS.REPROVADO;
  const isDevolvido = candidatura.status === CANDIDATURA_STATUS.DEVOLVIDO;
  const isReenviando = reenviandoId === candidatura.id;
  const showMotivo = (isRejected || isDevolvido) && candidatura.motivo;

  async function handleReenviar() {
    if (!onReenviar || isReenviando) return;
    await onReenviar(candidatura.id);
  }

  return (
    <div
      className={`group bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155]/50 rounded-2xl p-5 shadow-sm hover:border-slate-300 dark:hover:border-[#475569] transition-all flex flex-col ${
        isRejected ? "opacity-70 hover:opacity-90" : ""
      } ${isDevolvido ? "border-amber-200 dark:border-amber-500/30" : ""}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Avatar className="h-12 w-12 shrink-0 border border-slate-200 dark:border-[#334155]">
          <AvatarFallback className="bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-gray-300 text-base font-bold transition-colors">
            {candidatura.empresa.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="font-bold text-slate-900 dark:text-white text-[15px] leading-snug transition-colors">
              {candidatura.vaga}
            </h3>
            <span
              className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider ${statusConfig.colorClass} ${statusConfig.bgClass}`}
            >
              <StatusIcon size={10} />
              {statusConfig.label}
            </span>
          </div>

          <p className="text-sm font-semibold text-slate-600 dark:text-gray-400 mb-2 transition-colors">
            {candidatura.empresa}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 dark:text-gray-400 transition-colors">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-slate-400 dark:text-gray-500" />
              {candidatura.bairro}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-slate-400 dark:text-gray-500" />
              {candidatura.data}
            </span>
            {candidatura.avaliacao && (
              <span className="flex items-center gap-1">
                <Star size={11} className="fill-yellow-500 text-yellow-500" />
                {candidatura.avaliacao}
              </span>
            )}
          </div>

          {showMotivo && (
            <div
              className={`mt-3 p-3 rounded-xl border transition-colors ${
                isDevolvido
                  ? "bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30"
                  : "bg-slate-50 dark:bg-[#0F172A] border-slate-200 dark:border-[#334155]/50"
              }`}
            >
              {isDevolvido && (
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
                  Motivo da devolução
                </p>
              )}
              <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed transition-colors">
                &ldquo;{candidatura.motivo}&rdquo;
              </p>
            </div>
          )}
        </div>

        <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-2 shrink-0">
          <span className="text-[17px] font-extrabold text-[#F97316] tracking-tight tabular-nums">
            R$ {candidatura.valor.toFixed(2)}
          </span>
          {isDevolvido && onReenviar ? (
            <button
              type="button"
              onClick={() => void handleReenviar()}
              disabled={isReenviando}
              className="flex items-center gap-1.5 h-8 px-3.5 text-[12px] font-semibold bg-amber-500 hover:bg-amber-600 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-lg shadow-sm shadow-amber-500/20 dark:shadow-amber-900/20 transition-all"
            >
              {isReenviando ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <RotateCcw size={14} />
              )}
              Reenviar
            </button>
          ) : (
            !isRejected && (
              <button className="flex items-center gap-1 h-8 px-3.5 text-[12px] font-semibold bg-[#F97316] hover:bg-[#EA580C] text-white rounded-lg shadow-sm shadow-orange-500/20 dark:shadow-orange-900/20 group-hover:shadow-orange-500/30 transition-all">
                Detalhes
                <ChevronRight size={14} />
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
