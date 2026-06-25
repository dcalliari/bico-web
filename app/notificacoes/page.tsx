"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";

const notifications = [
  {
    title: "Nova candidatura recebida",
    description: "Uma nova candidatura entrou na fila de aprovação.",
    time: "3 min atrás",
    unread: true,
  },
  {
    title: "Perfil atualizado",
    description: "Seu cadastro foi salvo com sucesso.",
    time: "ontem",
    unread: false,
  },
];

export default function NotificacoesPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 pb-24">
      <NavBar />
      <main className="container mx-auto px-4 py-10">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-start gap-4">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              aria-label="Voltar"
            >
              <ArrowLeft size={16} />
            </button>

            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Notificações</h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                Alertas e novidades da sua conta.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-3">
            {notifications.map((notification) => (
              <article
                key={notification.title}
                className="rounded-2xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold text-slate-900 dark:text-white">{notification.title}</h2>
                      {notification.unread && (
                        <span className="h-2.5 w-2.5 rounded-full bg-orange-500" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">{notification.description}</p>
                  </div>
                  <span className="text-xs font-medium text-slate-400 dark:text-gray-500">{notification.time}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700/50 bg-white/70 dark:bg-[#1E293B]/70 p-6 text-sm text-slate-500 dark:text-gray-400">
            As notificações já têm rota própria e o botão da navbar agora leva até aqui.
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}