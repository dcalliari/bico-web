import { getJwtRoleFromToken } from "@/lib/auth/jwt";
import {
  canAccessGestorRoute,
  LOGIN_PROFILE,
  type LoginProfile,
} from "@/lib/constants/auth";
import { backendRoleToLoginProfile } from "@/lib/constants/roles";

export function getLoginProfileFromToken(token: string): LoginProfile | null {
  const role = getJwtRoleFromToken(token);
  if (!role) return null;
  return backendRoleToLoginProfile(role);
}

export function canAccessGestorFromToken(token: string): boolean {
  const profile = getLoginProfileFromToken(token);
  return profile === LOGIN_PROFILE.GESTOR || profile === LOGIN_PROFILE.ADMIN;
}

/** Valida gestor pelo JWT ou pelo perfil resolvido na sessão (API /me ou sondagem). */
export function canAccessGestorFromSession(
  token: string,
  profile: LoginProfile | null
): boolean {
  if (canAccessGestorFromToken(token)) return true;
  if (!profile) return false;
  return canAccessGestorRoute(profile);
}
