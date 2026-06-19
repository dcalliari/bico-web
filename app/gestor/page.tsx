"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";
import { useAuth } from "@/hooks/useAuth";
import { listarCandidaturasPendentes } from "@/lib/api/client";
import type { CandidaturaPendenteDto } from "@/lib/api/client";
import { LOGIN_PROFILE } from "@/lib/constants/auth";

export default function GestorPage() {
  const { isAuthenticated, loginProfile } = useAuth();
  const [candidaturas, setCandidaturas] = useState<CandidaturaPendenteDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPendentes() {
      if (!isAuthenticated) {
        setLoading(false);
        return;
      }

      if (loginProfile && loginProfile !== LOGIN_PROFILE.GESTOR && loginProfile !== LOGIN_PROFILE.ADMIN) {
        setLoading(false);
        return;
      }

      try {
        const data = await listarCandidaturasPendentes({ page: 0, size: 50 });
        setCandidaturas(data);
      } catch {
        setCandidaturas([]);
      } finally {
        setLoading(false);
      }
    }

    void loadPendentes();
  }, [isAuthenticated, loginProfile]);

  if (!loading && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 pb-24">
        <NavBar />
        <main className="container mx-auto px-4 py-20 text-center">
          <p className="text-lg font-bold text-slate-900 dark:text-white">Área do gestor</p>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-2">
            <Link href="/login?perfil=gestor" className="text-[#2563EB] hover:underline font-semibold">
              Faça login como gestor
            </Link>
          </p>
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 pb-24">
      <NavBar />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Painel do gestor</h1>
        <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
          Candidaturas pendentes no seu nível de aprovação
        </p>

        <div className="mt-8 flex flex-col gap-4">
          {loading ? (
            <p className="text-sm text-slate-500 dark:text-gray-400">Carregando candidaturas...</p>
          ) : candidaturas.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-8 text-center">
              <p className="text-slate-900 dark:text-white font-semibold">Nenhuma candidatura pendente</p>
              <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
                Quando houver novas solicitações, elas aparecerão aqui.
              </p>
            </div>
          ) : (
            candidaturas.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold text-slate-900 dark:text-white">{item.bico}</h2>
                    <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
                      {item.bicoTipo} · candidato: {item.user}
                    </p>
                  </div>
                  <span className="rounded-full bg-blue-100 dark:bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
                    {item.status}
                  </span>
                </div>
                <p className="mt-3 text-sm font-medium text-orange-600 dark:text-orange-400">
                  R$ {item.bicoValor.toFixed(2)}
                </p>
              </article>
            ))
          )}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
