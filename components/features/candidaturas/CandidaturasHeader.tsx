interface CandidaturasHeaderProps {
  inProgressCount: number;
  approvedCount: number;
  pendingCount: number;
  rejectedCount: number;
}

const STATS_STYLES = {
  approved: "text-green-600 dark:text-green-500",
  pending: "text-[#2563EB] dark:text-[#3B82F6]",
  rejected: "text-red-600 dark:text-red-500",
} as const;

export function CandidaturasHeader({
  inProgressCount,
  approvedCount,
  pendingCount,
  rejectedCount,
}: CandidaturasHeaderProps) {
  return (
    <section className="container mx-auto px-4 mt-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 mt-2">
        <div>
          <span className="text-xs font-bold tracking-widest text-slate-500 dark:text-gray-400 uppercase block mb-3 transition-colors">
            MEU PAINEL
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight transition-colors">
            Minhas <span className="italic text-[#F97316]">Candidaturas</span>
          </h1>
          <p className="text-slate-500 dark:text-gray-400 mt-2 text-base transition-colors">
            Você possui{" "}
            <strong className="text-slate-900 dark:text-white transition-colors">
              {inProgressCount} bicos
            </strong>{" "}
            em andamento na região de Belém.
          </p>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
          <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/50 rounded-2xl px-5 py-3 text-center min-w-[80px] shadow-sm dark:shadow-none transition-colors">
            <p className={`text-2xl font-extrabold ${STATS_STYLES.approved}`}>{approvedCount}</p>
            <p className="text-[10px] font-bold text-slate-500 dark:text-gray-400 mt-0.5 uppercase tracking-wider">
              Aprovadas
            </p>
          </div>
          <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/50 rounded-2xl px-5 py-3 text-center min-w-[80px] shadow-sm dark:shadow-none transition-colors">
            <p className={`text-2xl font-extrabold ${STATS_STYLES.pending}`}>{pendingCount}</p>
            <p className="text-[10px] font-bold text-slate-500 dark:text-gray-400 mt-0.5 uppercase tracking-wider">
              Em Análise
            </p>
          </div>
          <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/50 rounded-2xl px-5 py-3 text-center min-w-[80px] shadow-sm dark:shadow-none transition-colors">
            <p className={`text-2xl font-extrabold ${STATS_STYLES.rejected}`}>{rejectedCount}</p>
            <p className="text-[10px] font-bold text-slate-500 dark:text-gray-400 mt-0.5 uppercase tracking-wider">
              Reprovadas
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
