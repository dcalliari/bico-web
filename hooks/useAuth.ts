"use client";

import {
  formatSessionDisplayName,
  getSessionInitials,
  getSessionLogin,
} from "@/lib/auth/session";

export function useAuth() {
  const login = getSessionLogin();
  const isAuthenticated = Boolean(login);

  return {
    login,
    isAuthenticated,
    displayName: login ? formatSessionDisplayName(login) : null,
    initials: login ? getSessionInitials(login) : null,
  };
}
