"use client";

import { useEffect, useRef } from "react";

import { getToken } from "@/lib/api/client";
import { refreshLoginProfile } from "@/lib/auth/login-profile";

/** Revalida o perfil salvo no localStorage quando a sessão já está ativa. */
export function AuthProfileSync() {
  const synced = useRef(false);

  useEffect(() => {
    if (synced.current || !getToken()) return;
    synced.current = true;
    void refreshLoginProfile();
  }, []);

  return null;
}
