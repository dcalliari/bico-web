"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { LoginProfileTabs } from "@/components/features/auth/LoginProfileTabs";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { verifyLoginProfile } from "@/lib/auth/login-profile";
import { saveLoginProfile } from "@/lib/auth/session-profile";
import {
  LOGIN_PROFILE,
  LOGIN_PROFILE_ROUTES,
  type LoginProfile,
} from "@/lib/constants/auth";
import { clearSession, isHttpError, login, saveSession } from "@/lib/api/client";

const inputClassName =
  "py-5 bg-slate-100 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700/50 text-slate-900 dark:text-gray-200 placeholder:text-slate-500 dark:placeholder:text-gray-400 rounded-xl focus-visible:ring-1 focus-visible:ring-orange-500/50 shadow-inner shadow-black/5 dark:shadow-black/10";

interface LoginFormProps {
  initialProfile?: LoginProfile;
}

export function LoginForm({ initialProfile = LOGIN_PROFILE.FREELANCER }: LoginFormProps) {
  const router = useRouter();
  const { toast } = useToast();

  const [activeProfile, setActiveProfile] = useState<LoginProfile>(initialProfile);
  const [loginValue, setLoginValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!loginValue || !passwordValue) {
      toast("Informe login e senha.", "error");
      return;
    }

    try {
      setLoading(true);
      const response = await login({ login: loginValue, password: passwordValue });
      saveSession(response.token);

      const isAllowed = await verifyLoginProfile(activeProfile);
      if (!isAllowed) {
        clearSession();
        toast("Esta conta não tem acesso ao perfil selecionado.", "error");
        return;
      }

      saveLoginProfile(activeProfile);
      toast("Login realizado com sucesso.", "success");
      router.push(LOGIN_PROFILE_ROUTES[activeProfile]);
    } catch (err) {
      if (isHttpError(err) && err.status === 0) {
        toast("Falha de conexão com o servidor. Verifique se o backend está online.", "error");
        return;
      }
      toast("Erro no login ou senha.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-2xl">
      <div className="text-center mb-8">
        <Link href="/" className="inline-flex items-center gap-1 group">
          <span className="text-orange-500 font-bold text-3xl tracking-tight group-hover:text-orange-600">
            Bico
          </span>
          <span className="text-blue-600 dark:text-blue-500 font-bold text-3xl tracking-tight group-hover:text-blue-700 dark:group-hover:text-blue-400">
            Vagas
          </span>
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
          Entrar na plataforma
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
          Escolha seu perfil e acesse com login e senha
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-6 sm:p-8 shadow-lg shadow-black/5 dark:shadow-black/20">
        <LoginProfileTabs activeProfile={activeProfile} onChange={setActiveProfile} />

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
          <Input
            value={loginValue}
            onChange={(e) => setLoginValue(e.target.value)}
            placeholder="Login"
            autoComplete="username"
            className={inputClassName}
          />
          <Input
            value={passwordValue}
            onChange={(e) => setPasswordValue(e.target.value)}
            placeholder="Senha"
            type="password"
            autoComplete="current-password"
            className={inputClassName}
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-full bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors disabled:opacity-60"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>

          {activeProfile === LOGIN_PROFILE.FREELANCER && (
            <p className="text-xs text-center text-slate-500 dark:text-gray-400 mt-1">
              Novo por aqui? Cadastre-se pelo endpoint de registro da API.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
