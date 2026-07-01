import { LOGIN_PROFILE, type LoginProfile } from "@/lib/constants/auth";

export const BACKEND_ROLE = {
  ADMIN: "ADMIN",
  APROVADOR_N1: "APROVADOR_N1",
  APROVADOR_N2: "APROVADOR_N2",
  APROVADOR_N3: "APROVADOR_N3",
  FREELANCER: "FREELANCER",
} as const;

export type BackendRole = (typeof BACKEND_ROLE)[keyof typeof BACKEND_ROLE];

const GESTOR_ROLES: ReadonlySet<string> = new Set([
  BACKEND_ROLE.APROVADOR_N1,
  BACKEND_ROLE.APROVADOR_N2,
  BACKEND_ROLE.APROVADOR_N3,
]);

/** Normaliza códigos vindos do JWT ou da API (ex.: `ROLE_ADMIN` → `ADMIN`). */
export function normalizeBackendRoleCode(value: string): string {
  const trimmed = value.trim();
  const withoutPrefix = trimmed.startsWith("ROLE_") ? trimmed.slice(5) : trimmed;
  return withoutPrefix.toUpperCase();
}

export function backendRoleToLoginProfile(role: string): LoginProfile {
  const normalized = normalizeBackendRoleCode(role);
  if (normalized === BACKEND_ROLE.ADMIN) return LOGIN_PROFILE.ADMIN;
  if (GESTOR_ROLES.has(normalized)) return LOGIN_PROFILE.GESTOR;
  return LOGIN_PROFILE.FREELANCER;
}
