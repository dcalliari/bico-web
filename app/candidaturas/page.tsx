"use client";

import Link from "next/link";
import { NavBar } from "@/components/layout/NavBar";
import { BottomNav } from "@/components/layout/BottomNav";
import { CandidaturaCard } from "@/components/features/candidaturas/CandidaturaCard";
import { CandidaturasFilters } from "@/components/features/candidaturas/CandidaturasFilters";
import { CandidaturasHeader } from "@/components/features/candidaturas/CandidaturasHeader";
import { useToast } from "@/components/ui/toast";
import { useCandidaturas } from "@/hooks/useCandidaturas";
import { CANDIDATURA_MESSAGES } from "@/lib/constants/candidaturas";

export default function MinhasCandidaturas() {
  const { toast } = useToast();
  const {
    activeFilter,
    setActiveFilter,
    filteredCandidaturas,
    stats,
    loading,
    isAuthenticated,
    reenviar,
    reenviandoId,
  } = useCandidaturas();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300 pb-24">
      <NavBar />

      <CandidaturasHeader
        approvedCount={stats.approved}
        pendingCount={stats.pending}
        rejectedCount={stats.rejected}
      />

      <CandidaturasFilters activeFilter={activeFilter} onChangeFilter={setActiveFilter} />

      <main className="container mx-auto px-4 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-bold text-slate-800 dark:text-gray-200 transition-colors">
            {filteredCandidaturas.length} resultado{filteredCandidaturas.length !== 1 ? "s" : ""}
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {loading ? (
            <p className="text-sm text-slate-500 dark:text-gray-400">Carregando candidaturas...</p>
          ) : (
            filteredCandidaturas.map((candidatura) => (
              <CandidaturaCard
                key={candidatura.id}
                candidatura={candidatura}
                reenviando={reenviandoId === candidatura.id}
                onReenviar={async (id) => {
                  const ok = await reenviar(id);
                  toast(
                    ok ? "Candidatura reenviada para análise." : "Não foi possível reenviar.",
                    ok ? "success" : "error"
                  );
                  return ok;
                }}
              />
            ))
          )}
        </div>

        {!loading && !isAuthenticated && (
          <div className="text-center py-20">
            <p className="text-slate-900 dark:text-white font-bold text-lg transition-colors">
              Faça login para ver suas candidaturas
            </p>
            <p className="text-slate-500 dark:text-gray-400 text-sm mt-1 transition-colors">
              <Link href="/login" className="text-[#2563EB] hover:underline font-semibold">
                Entrar na conta
              </Link>
            </p>
          </div>
        )}

        {!loading && isAuthenticated && filteredCandidaturas.length === 0 && (
          <div className="text-center py-20">
            <p className="text-4xl mb-3">🤷</p>
            <p className="text-slate-900 dark:text-white font-bold text-lg transition-colors">Nenhum resultado</p>
            <p className="text-slate-500 dark:text-gray-400 text-sm mt-1 transition-colors">
              Tente outro filtro ou{" "}
              <Link href="/" className="text-[#2563EB] hover:underline font-semibold">
                explore novas vagas
              </Link>
              .
            </p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
