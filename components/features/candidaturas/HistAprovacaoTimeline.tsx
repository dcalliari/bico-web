import { HIST_APROVACAO_DECISAO_CONFIG } from "@/lib/constants/candidaturas";
import type { HistAprovacaoStep } from "@/types/candidaturas";

interface HistAprovacaoTimelineProps {
  steps: HistAprovacaoStep[];
}

export function HistAprovacaoTimeline({ steps }: HistAprovacaoTimelineProps) {
  return (
    <ol className="relative flex flex-col">
      {steps.map((step, index) => {
        const config = HIST_APROVACAO_DECISAO_CONFIG[step.decisao];
        const StepIcon = config.icon;
        const isLast = index === steps.length - 1;

        return (
          <li key={step.id} className="relative flex gap-3 pb-5 last:pb-0">
            {!isLast && (
              <span
                aria-hidden
                className="absolute left-[15px] top-8 bottom-0 w-px bg-slate-200 dark:bg-slate-700"
              />
            )}

            <span
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${config.bgClass}`}
            >
              <StepIcon size={16} className={config.colorClass} />
            </span>

            <div className="flex-1 min-w-0 pt-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-sm font-semibold ${config.colorClass}`}>
                  {config.label}
                </span>
                {step.nivel && (
                  <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-gray-300">
                    {step.nivel}
                  </span>
                )}
              </div>

              {step.autor && (
                <p className="text-sm font-medium text-slate-700 dark:text-gray-300 mt-0.5">
                  {step.autor}
                </p>
              )}
              <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                {step.dataLabel}
              </p>

              {step.motivo && (
                <div className="mt-2 p-3 bg-slate-50 dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-[#334155]/50">
                  <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                    &ldquo;{step.motivo}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
