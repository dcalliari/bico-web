"use client";

import Link from "next/link";

import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";
import { useAuth } from "@/hooks/useAuth";
import { LOGIN_PROFILE } from "@/lib/constants/auth";

export default function AdminPage() {
  const { isAuthenticated, displayName, loginProfile } = useAuth();
  const isAdmin = loginProfile === LOGIN_PROFILE.ADMIN;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 pb-24">
        <NavBar />
        <main className="container mx-auto px-4 py-20 text-center">
          <p className="text-lg font-bold text-slate-900 dark:text-white">Área administrativa</p>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-2">
            <Link href="/login?perfil=admin" className="text-[#2563EB] hover:underline font-semibold">
              Faça login como administrador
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
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Painel administrativo</h1>
        <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
          Olá, {displayName}. Gerencie usuários e configurações do sistema.
        </p>

        {!isAdmin ? (
          <div className="mt-8 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 p-6">
            <p className="font-semibold text-amber-800 dark:text-amber-300">Acesso restrito</p>
            <p className="text-sm text-amber-700 dark:text-amber-200/80 mt-1">
              Esta área é exclusiva para administradores.{" "}
              <Link href="/login?perfil=admin" className="underline font-semibold">
                Entrar como admin
              </Link>
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <section className="rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-6 shadow-sm">
              <h2 className="font-semibold text-slate-900 dark:text-white">Usuários</h2>
              <p className="text-sm text-slate-500 dark:text-gray-400 mt-2">
                Gerencie papéis e contas via API `/api/v1/admin`.
              </p>
            </section>
            <section className="rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-6 shadow-sm">
              <h2 className="font-semibold text-slate-900 dark:text-white">Vagas</h2>
              <p className="text-sm text-slate-500 dark:text-gray-400 mt-2">
                Publicação e manutenção de bicos pelo endpoint de registro.
              </p>
            </section>
            <section className="rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-6 shadow-sm sm:col-span-2">
              <h2 className="font-semibold text-slate-900 dark:text-white">Gestão de candidaturas</h2>
              <p className="text-sm text-slate-500 dark:text-gray-400 mt-2">
                Acompanhe aprovações no{" "}
                <Link href="/gestor" className="text-[#2563EB] hover:underline font-semibold">
                  painel do gestor
                </Link>
                .
              </p>
            </section>
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
