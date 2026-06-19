import { notifySessionChanged } from "@/lib/auth/session-events";
import {
  LOGIN_PROFILE,
  type LoginProfile,
} from "@/lib/constants/auth";

const PROFILE_KEY = "bico:login-profile";

function canUseLocalStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function saveLoginProfile(profile: LoginProfile): void {
  if (!canUseLocalStorage()) return;
  window.localStorage.setItem(PROFILE_KEY, profile);
  notifySessionChanged();
}

export function getLoginProfile(): LoginProfile | null {
  if (!canUseLocalStorage()) return null;
  const value = window.localStorage.getItem(PROFILE_KEY);
  if (value === LOGIN_PROFILE.FREELANCER || value === LOGIN_PROFILE.GESTOR || value === LOGIN_PROFILE.ADMIN) {
    return value;
  }
  return null;
}

export function clearLoginProfile(): void {
  if (!canUseLocalStorage()) return;
  window.localStorage.removeItem(PROFILE_KEY);
  notifySessionChanged();
}
