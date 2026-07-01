import { getJwtExpirationSeconds } from "@/lib/auth/jwt";
import { getToken } from "@/lib/api/client";
import {
  AUTH_PROFILE_COOKIE_NAME,
  AUTH_TOKEN_COOKIE_NAME,
  parseLoginProfile,
  type LoginProfile,
} from "@/lib/constants/auth";

const PROFILE_STORAGE_KEY = "bico:login-profile";

function appendCookieLifetime(parts: string[], token?: string | null): void {
  const value = token ?? getToken();
  if (!value) return;

  const exp = getJwtExpirationSeconds(value);
  if (exp == null) return;

  const maxAge = Math.max(0, exp - Math.floor(Date.now() / 1000));
  parts.push(`max-age=${maxAge}`);
}

function buildCookie(name: string, value: string, token?: string | null): string {
  const parts = [`${name}=${encodeURIComponent(value)}`, "path=/", "SameSite=Lax"];
  appendCookieLifetime(parts, token);

  if (process.env.NODE_ENV === "production") {
    parts.push("Secure");
  }

  return parts.join("; ");
}

function clearCookie(name: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
}

export function syncAuthTokenCookie(token: string): void {
  if (typeof document === "undefined") return;
  document.cookie = buildCookie(AUTH_TOKEN_COOKIE_NAME, token, token);
}

export function clearAuthTokenCookie(): void {
  clearCookie(AUTH_TOKEN_COOKIE_NAME);
}

export function syncLoginProfileCookie(profile: LoginProfile): void {
  if (typeof document === "undefined") return;
  document.cookie = buildCookie(AUTH_PROFILE_COOKIE_NAME, profile);
}

export function clearLoginProfileCookie(): void {
  clearCookie(AUTH_PROFILE_COOKIE_NAME);
}

/** Garante cookies de sessão antes de navegar para rotas protegidas pelo proxy. */
export function ensureAuthCookiesSynced(): void {
  const token = getToken();
  if (token) syncAuthTokenCookie(token);

  if (typeof window === "undefined") return;
  const profile = parseLoginProfile(window.localStorage.getItem(PROFILE_STORAGE_KEY));
  if (profile) syncLoginProfileCookie(profile);
}
