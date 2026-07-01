"use client";

import { useEffect, useRef } from "react";

import { getToken } from "@/lib/api/client";
import { ensureAuthCookiesSynced } from "@/lib/auth/auth-cookie";
import { refreshLoginProfile } from "@/lib/auth/login-profile";

/** Revalida o perfil salvo no localStorage e espelha o JWT no cookie para o middleware. */
export function AuthProfileSync() {
  const synced = useRef(false);

  useEffect(() => {
    if (synced.current) return;

    const token = getToken();
    if (!token) return;

    synced.current = true;
    ensureAuthCookiesSynced();
    void refreshLoginProfile();
  }, []);

  return null;
}
