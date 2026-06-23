"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { ProfileForm } from "@/components/features/perfil/ProfileForm";
import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";
import { useToast } from "@/components/ui/toast";
import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";

export default function PerfilPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const { login, mail, loading, saving, save } = useProfile(isAuthenticated);

  if (!loading && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 pb-24">
        <NavBar />
        <main className="container mx-auto px-4 py-20 text-center">
          <p className="text-lg font-bold text-slate-900 dark:text-white">Meu perfil</p>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-2">
            <Link href="/login" className="text-[#2563EB] hover:underline font-semibold">
              Faça login para editar seus dados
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
      <main className="container mx-auto px-4 py-10 flex justify-center">
        <div className="w-full max-w-md">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center">Meu perfil</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-gray-400 text-center">
            Atualize seu login e e-mail
          </p>

          <div className="mt-8 rounded-2xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-6 sm:p-8 shadow-lg">
            {loading ? (
              <p className="text-sm text-slate-500 dark:text-gray-400">Carregando perfil...</p>
            ) : (
              <ProfileForm
                key={`${login}-${mail}`}
                initialLogin={login}
                initialMail={mail}
                loading={saving}
                onSubmit={async (nextLogin, nextMail) => {
                  const ok = await save(nextLogin, nextMail);
                  if (ok) {
                    toast("Perfil atualizado com sucesso.", "success");
                    router.refresh();
                    return;
                  }
                  toast("Não foi possível atualizar o perfil.", "error");
                }}
              />
            )}
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
