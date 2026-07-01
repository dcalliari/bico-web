"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { resolveLoginProfile } from "@/lib/auth/login-profile";
import { getSafeRedirectPath } from "@/lib/auth/redirect";
import { saveLoginProfile } from "@/lib/auth/session-profile";
import {
  AUTH_REDIRECT_QUERY_PARAM,
  canAccessRoute,
  LOGIN_PROFILE_ROUTES,
} from "@/lib/constants/auth";
import { clearSession, isHttpError, login, saveSession } from "@/lib/api/client";
import { AUTH_INPUT_CLASSNAME } from "@/lib/constants/forms";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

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

      const profile = await resolveLoginProfile();
      saveLoginProfile(profile);
      toast("Login realizado com sucesso.", "success");

      const rawRedirect = searchParams.get(AUTH_REDIRECT_QUERY_PARAM);
      const safeRedirect = rawRedirect
        ? getSafeRedirectPath(rawRedirect, "")
        : "";
      const destination =
        safeRedirect && canAccessRoute(profile, safeRedirect)
          ? safeRedirect
          : LOGIN_PROFILE_ROUTES[profile];

      router.push(destination);
    } catch (err) {
      if (isHttpError(err) && err.status === 0) {
        toast("Falha de conexão com o servidor. Verifique se o backend está online.", "error");
        return;
      }
      clearSession();
      toast("Erro no login ou senha.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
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
          Acesse com login e senha
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-6 sm:p-8 shadow-lg shadow-black/5 dark:shadow-black/20">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Input
            value={loginValue}
            onChange={(e) => setLoginValue(e.target.value)}
            placeholder="Login"
            autoComplete="username"
            className={AUTH_INPUT_CLASSNAME}
          />
          <Input
            value={passwordValue}
            onChange={(e) => setPasswordValue(e.target.value)}
            placeholder="Senha"
            type="password"
            autoComplete="current-password"
            className={AUTH_INPUT_CLASSNAME}
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-full bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors disabled:opacity-60"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>

          <p className="text-xs text-center text-slate-500 dark:text-gray-400 mt-1">
            Novo por aqui?{" "}
            <Link href="/cadastro" className="font-semibold text-[#2563EB] hover:underline">
              Criar conta
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
