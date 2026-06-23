"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { isHttpError, register } from "@/lib/api/client";
import { AUTH_INPUT_CLASSNAME } from "@/lib/constants/forms";

export function RegisterForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [loginValue, setLoginValue] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!loginValue || !emailValue || !passwordValue) {
      toast("Preencha login, e-mail e senha.", "error");
      return;
    }

    try {
      setLoading(true);
      await register({
        login: loginValue.trim(),
        mail: emailValue.trim(),
        password: passwordValue,
      });
      toast("Cadastro realizado com sucesso. Faça login para continuar.", "success");
      router.push("/login");
    } catch (err) {
      if (isHttpError(err) && err.status === 0) {
        toast("Falha de conexão com o servidor.", "error");
        return;
      }
      toast("Não foi possível realizar o cadastro.", "error");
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
        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Criar conta</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">Cadastro de profissional</p>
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
            value={emailValue}
            onChange={(e) => setEmailValue(e.target.value)}
            placeholder="E-mail"
            type="email"
            autoComplete="email"
            className={AUTH_INPUT_CLASSNAME}
          />
          <Input
            value={passwordValue}
            onChange={(e) => setPasswordValue(e.target.value)}
            placeholder="Senha"
            type="password"
            autoComplete="new-password"
            className={AUTH_INPUT_CLASSNAME}
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-full bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors disabled:opacity-60"
          >
            {loading ? "Cadastrando..." : "Cadastrar"}
          </button>

          <p className="text-xs text-center text-slate-500 dark:text-gray-400 mt-1">
            Já tem conta?{" "}
            <Link href="/login" className="font-semibold text-[#2563EB] hover:underline">
              Entrar
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
