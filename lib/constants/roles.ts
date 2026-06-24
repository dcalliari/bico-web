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

export function backendRoleToLoginProfile(role: string): LoginProfile {
  if (role === BACKEND_ROLE.ADMIN) return LOGIN_PROFILE.ADMIN;
  if (GESTOR_ROLES.has(role)) return LOGIN_PROFILE.GESTOR;
  return LOGIN_PROFILE.FREELANCER;
}
