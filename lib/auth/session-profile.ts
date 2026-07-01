import { notifySessionChanged } from "@/lib/auth/session-events";
import {
  clearLoginProfileCookie,
  syncLoginProfileCookie,
} from "@/lib/auth/auth-cookie";
import {
  parseLoginProfile,
  type LoginProfile,
} from "@/lib/constants/auth";

const PROFILE_KEY = "bico:login-profile";

function canUseLocalStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function saveLoginProfile(profile: LoginProfile): void {
  if (!canUseLocalStorage()) return;
  window.localStorage.setItem(PROFILE_KEY, profile);
  syncLoginProfileCookie(profile);
  notifySessionChanged();
}

export function getLoginProfile(): LoginProfile | null {
  if (!canUseLocalStorage()) return null;
  return parseLoginProfile(window.localStorage.getItem(PROFILE_KEY));
}

export function clearLoginProfile(): void {
  if (!canUseLocalStorage()) return;
  window.localStorage.removeItem(PROFILE_KEY);
  clearLoginProfileCookie();
  notifySessionChanged();
}
