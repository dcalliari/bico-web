"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

import { isHttpError, login, saveSession } from "@/lib/api/client";

export default function LoginPage() {
  const router = useRouter();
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
      toast("Login realizado com sucesso.", "success");
      router.push("/");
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
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Entrar</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <Input
              value={loginValue}
              onChange={(e) => setLoginValue(e.target.value)}
              placeholder="Login"
              autoComplete="username"
            />
            <Input
              value={passwordValue}
              onChange={(e) => setPasswordValue(e.target.value)}
              placeholder="Senha"
              type="password"
              autoComplete="current-password"
            />

            <Button type="submit" disabled={loading} className="mt-2">
              {loading ? "Entrando..." : "Entrar"}
            </Button>

            <p className="text-xs text-muted-foreground mt-1">
              Se não tiver conta, use a página de cadastro do backend.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

