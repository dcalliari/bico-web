"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";

const conversations = [
  {
    name: "Suporte Bico Vagas",
    preview: "Recebemos sua mensagem e vamos responder em breve.",
    time: "agora",
  },
  {
    name: "Cliente Premium",
    preview: "Podemos combinar o horário do serviço para amanhã?",
    time: "há 2h",
  },
];

export default function MensagensPage() {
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
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Mensagens</h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                Conversas e contatos recentes.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-3">
            {conversations.map((conversation) => (
              <article
                key={conversation.name}
                className="rounded-2xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-semibold text-slate-900 dark:text-white">{conversation.name}</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">{conversation.preview}</p>
                  </div>
                  <span className="text-xs font-medium text-slate-400 dark:text-gray-500">{conversation.time}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700/50 bg-white/70 dark:bg-[#1E293B]/70 p-6 text-sm text-slate-500 dark:text-gray-400">
            Esta área pode evoluir para chat em tempo real, mas a navegação já está funcional.
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}