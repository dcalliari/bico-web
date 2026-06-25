"use client";

import { useEffect, useState } from "react";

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

export function useAuth() {
  const [auth, setAuth] = useState<AuthState>(LOGGED_OUT_STATE);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setAuth(readAuthState());
    setIsMounted(true);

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

  return { ...auth, isMounted };
}
