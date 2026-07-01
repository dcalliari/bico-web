"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { PendenteCard } from "@/components/features/gestor/PendenteCard";
import { BicoForm } from "@/components/features/vagas/BicoForm";
import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { useAuth } from "@/hooks/useAuth";
import { useGestorPendentes } from "@/hooks/useGestorPendentes";
import { bicoToForm, emptyBicoForm, useVagasGestao } from "@/hooks/useVagasGestao";
import type { ListBicosDto } from "@/lib/api/client";
import { LOGIN_PROFILE } from "@/lib/constants/auth";

export default function GestorPage() {
  const { isAuthenticated, isMounted, loginProfile } = useAuth();
  const { toast } = useToast();
  const canManage = Boolean(
    isMounted &&
      isAuthenticated &&
      loginProfile &&
      (loginProfile === LOGIN_PROFILE.GESTOR || loginProfile === LOGIN_PROFILE.ADMIN)
  );
  const { candidaturas, loading, actionId, aprovar, rejeitar } = useGestorPendentes(canManage);
  const { bicos, loading: loadingBicos, saving, hasUserId, create, update, toDatetimeLocalValue } =
    useVagasGestao(canManage);
  const [createOpen, setCreateOpen] = useState(false);
  const [editingBico, setEditingBico] = useState<ListBicosDto | null>(null);

  const createInitial = useMemo(() => emptyBicoForm(), []);

  if (isMounted && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 pb-24">
        <NavBar />
        <main className="container mx-auto px-4 py-20 text-center">
          <p className="text-lg font-bold text-slate-900 dark:text-white">Área do gestor</p>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-2">
            <Link href="/login" className="text-[#2563EB] hover:underline font-semibold">
              Faça login
            </Link>
          </p>
        </main>
        <BottomNav />
      </div>
    );
  }

  if (
    isMounted &&
    isAuthenticated &&
    loginProfile &&
    loginProfile !== LOGIN_PROFILE.GESTOR &&
    loginProfile !== LOGIN_PROFILE.ADMIN
  ) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 pb-24">
        <NavBar />
        <main className="container mx-auto px-4 py-20 text-center">
          <p className="text-lg font-bold text-slate-900 dark:text-white">Área do gestor</p>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-2">
            Sua conta não tem permissão de gestor.{" "}
            <Link href="/" className="text-[#2563EB] hover:underline font-semibold">
              Voltar ao início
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
              <PendenteCard
                key={item.id}
                item={item}
                actionId={actionId}
                onAprovar={async (id) => {
                  const ok = await aprovar(id);
                  toast(ok ? "Candidatura aprovada." : "Não foi possível aprovar.", ok ? "success" : "error");
                  return ok;
                }}
                onRejeitar={async (id, motive) => {
                  const ok = await rejeitar(id, motive);
                  toast(ok ? "Candidatura rejeitada." : "Não foi possível rejeitar.", ok ? "success" : "error");
                  return ok;
                }}
              />
            ))
          )}
        </div>

        <section className="mt-10">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Minhas vagas publicadas</h2>
              <p className="text-sm text-slate-500 dark:text-gray-400">
                Vagas que você publicou na plataforma.
              </p>
            </div>

            <Dialog open={createOpen} onOpenChange={setCreateOpen}>
              <DialogTrigger asChild>
                <Button type="button">Nova vaga</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Publicar vaga</DialogTitle>
                  <DialogDescription>Preencha os dados para publicar um novo bico.</DialogDescription>
                </DialogHeader>
                <BicoForm
                  initial={createInitial}
                  submitLabel="Publicar vaga"
                  loading={saving}
                  datetimeLocalValue={toDatetimeLocalValue(createInitial.dataHoraServico)}
                  onSubmit={async (form) => {
                    const ok = await create(form);
                    toast(ok ? "Vaga publicada com sucesso." : "Falha ao publicar vaga.", ok ? "success" : "error");
                    if (ok) setCreateOpen(false);
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>

          <div className="mt-4 grid gap-3">
            {loadingBicos ? (
              <p className="text-sm text-slate-500 dark:text-gray-400">Carregando vagas...</p>
            ) : !hasUserId ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-6 text-sm text-slate-500 dark:text-gray-400">
                Não foi possível identificar seu usuário para listar vagas publicadas.
              </div>
            ) : bicos.length === 0 ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-6 text-sm text-slate-500 dark:text-gray-400">
                Nenhuma vaga encontrada.
              </div>
            ) : (
              bicos.map((bico) => (
                <article
                  key={bico.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white">{bico.name}</h3>
                      <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">{bico.description}</p>
                    </div>
                    <p className="text-sm font-medium text-orange-600 dark:text-orange-400">R$ {bico.price.toFixed(2)}</p>
                  </div>

                  <Dialog
                    open={editingBico?.id === bico.id}
                    onOpenChange={(open) => setEditingBico(open ? bico : null)}
                  >
                    <DialogTrigger asChild>
                      <Button type="button" variant="outline" className="mt-4">
                        Editar vaga
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Editar vaga</DialogTitle>
                        <DialogDescription>Atualize os dados da vaga selecionada.</DialogDescription>
                      </DialogHeader>
                      <BicoForm
                        initial={bicoToForm(bico)}
                        submitLabel="Salvar alterações"
                        loading={saving}
                        datetimeLocalValue={toDatetimeLocalValue(bico.dataHoraServico)}
                        onSubmit={async (form) => {
                          const ok = await update(bico.id, form);
                          toast(ok ? "Vaga atualizada." : "Falha ao atualizar vaga.", ok ? "success" : "error");
                          if (ok) setEditingBico(null);
                        }}
                      />
                    </DialogContent>
                  </Dialog>
                </article>
              ))
            )}
          </div>
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
