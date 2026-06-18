"use client";

import { useEffect, useState } from "react";

import {
  formatSessionDisplayName,
  getSessionInitials,
  getSessionLogin,
} from "@/lib/auth/session";
import { SESSION_CHANGED_EVENT } from "@/lib/auth/session-events";

interface AuthState {
  login: string | null;
  isAuthenticated: boolean;
  displayName: string | null;
  initials: string | null;
}

function readAuthState(): AuthState {
  const login = getSessionLogin();
  return {
    login,
    isAuthenticated: Boolean(login),
    displayName: login ? formatSessionDisplayName(login) : null,
    initials: login ? getSessionInitials(login) : null,
  };
}

const LOGGED_OUT_STATE: AuthState = {
  login: null,
  isAuthenticated: false,
  displayName: null,
  initials: null,
};

export function useAuth() {
  const [auth, setAuth] = useState<AuthState>(LOGGED_OUT_STATE);

  useEffect(() => {
    setAuth(readAuthState());

    function syncAuthState() {
      setAuth(readAuthState());
    }

    window.addEventListener(SESSION_CHANGED_EVENT, syncAuthState);
    window.addEventListener("storage", syncAuthState);

    return () => {
      window.removeEventListener(SESSION_CHANGED_EVENT, syncAuthState);
      window.removeEventListener("storage", syncAuthState);
    };
  }, []);

  return auth;
}
