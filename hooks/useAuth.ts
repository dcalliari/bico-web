"use client";

import { useSyncExternalStore } from "react";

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

// Flag de hidratação via useSyncExternalStore: getServerSnapshot retorna false
// (SSR) e getSnapshot retorna true (client), então isMounted vira true após a
// hidratação sem precisar de setState dentro de um effect.
const noopSubscribe = (): (() => void) => () => {};
const getMountedSnapshot = (): boolean => true;
const getMountedServerSnapshot = (): boolean => false;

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
  const isMounted = useSyncExternalStore(
    noopSubscribe,
    getMountedSnapshot,
    getMountedServerSnapshot,
  );

  return { ...auth, isMounted };
}
