"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import {
  formatSessionDisplayName,
  getSessionInitials,
  getSessionLogin,
} from "@/lib/auth/session";
import { getLoginProfile } from "@/lib/auth/session-profile";
import { SESSION_CHANGED_EVENT } from "@/lib/auth/session-events";
import { getLoginProfileLabel } from "@/lib/constants/auth";
import type { LoginProfile } from "@/lib/constants/auth";

interface AuthState {
  login: string | null;
  isAuthenticated: boolean;
  displayName: string | null;
  initials: string | null;
  loginProfile: LoginProfile | null;
  profileLabel: string | null;
}

function readAuthState(): AuthState {
  const login = getSessionLogin();
  const loginProfile = getLoginProfile();

  return {
    login,
    isAuthenticated: Boolean(login),
    displayName: login ? formatSessionDisplayName(login) : null,
    initials: login ? getSessionInitials(login) : null,
    loginProfile,
    profileLabel: loginProfile ? getLoginProfileLabel(loginProfile) : null,
  };
}

const LOGGED_OUT_STATE: AuthState = {
  login: null,
  isAuthenticated: false,
  displayName: null,
  initials: null,
  loginProfile: null,
  profileLabel: null,
};

// Snapshot em cache para preservar estabilidade referencial — readAuthState()
// retorna um novo objeto a cada chamada, o que causaria re-render infinito no
// useSyncExternalStore se não comparássemos os valores.
let cachedSnapshot: AuthState = LOGGED_OUT_STATE;

function getSnapshot(): AuthState {
  const next = readAuthState();
  if (
    next.login === cachedSnapshot.login &&
    next.isAuthenticated === cachedSnapshot.isAuthenticated &&
    next.displayName === cachedSnapshot.displayName &&
    next.initials === cachedSnapshot.initials &&
    next.loginProfile === cachedSnapshot.loginProfile &&
    next.profileLabel === cachedSnapshot.profileLabel
  ) {
    return cachedSnapshot;
  }
  cachedSnapshot = next;
  return cachedSnapshot;
}

function getServerSnapshot(): AuthState {
  return LOGGED_OUT_STATE;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener(SESSION_CHANGED_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(SESSION_CHANGED_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useAuth() {
  const auth = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return { ...auth, isMounted };
}
