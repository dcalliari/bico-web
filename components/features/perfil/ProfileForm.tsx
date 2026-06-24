"use client";

import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { AUTH_INPUT_CLASSNAME } from "@/lib/constants/forms";

interface ProfileFormProps {
  initialLogin: string;
  initialMail: string;
  loading?: boolean;
  onSubmit: (login: string, mail: string) => void | Promise<void>;
}

export function ProfileForm({
  initialLogin,
  initialMail,
  loading = false,
  onSubmit,
}: ProfileFormProps) {
  const [login, setLogin] = useState(initialLogin);
  const [mail, setMail] = useState(initialMail);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!login.trim() || !mail.trim()) return;
    await onSubmit(login.trim(), mail.trim());
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-3">
      <Input
        value={login}
        onChange={(e) => setLogin(e.target.value)}
        placeholder="Login"
        autoComplete="username"
        className={AUTH_INPUT_CLASSNAME}
        required
      />
      <Input
        value={mail}
        onChange={(e) => setMail(e.target.value)}
        placeholder="E-mail"
        type="email"
        autoComplete="email"
        className={AUTH_INPUT_CLASSNAME}
        required
      />
      <button
        type="submit"
        disabled={loading}
        className="mt-2 w-full rounded-full bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors disabled:opacity-60"
      >
        {loading ? "Salvando..." : "Salvar alterações"}
      </button>
    </form>
  );
}
