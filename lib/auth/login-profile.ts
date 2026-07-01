import {
  apiClient,
  getToken,
  isForbidden,
  isHttpError,
  isUnauthorized,
} from "@/lib/api/client";
import { getJwtRole } from "@/lib/auth/jwt";
import { saveLoginProfile } from "@/lib/auth/session-profile";
import { LOGIN_PROFILE, type LoginProfile } from "@/lib/constants/auth";
import { BACKEND_ROLE, backendRoleToLoginProfile } from "@/lib/constants/roles";
import { backendEnumToCode } from "@/lib/mappers/backend-enum";

const SILENT_REQUEST = { silent: true } as const;

function normalizeRole(value: unknown): string | null {
  if (typeof value === "string" && value.length > 0) return value;
  if (value && typeof value === "object") {
    const code = backendEnumToCode(value as { codigo?: string; descricao?: string });
    if (code) return code;
  }
  return null;
}

async function resolveRoleFromMe(): Promise<string | null> {
  try {
    const me = await apiClient.getMe(SILENT_REQUEST);
    return normalizeRole(me.role);
  } catch {
    // GET /me pode falhar em ambientes legados; segue para JWT e fallbacks.
    return null;
  }
}

function resolveRoleFromJwt(): string | null {
  return normalizeRole(getJwtRole());
}

async function hasAdminAccess(): Promise<boolean> {
  try {
    await apiClient.patch(
      "/api/v1/admin/00000000-0000-0000-0000-000000000000/role",
      { role: BACKEND_ROLE.FREELANCER },
      SILENT_REQUEST
    );
    return true;
  } catch (err) {
    if (isForbidden(err) || isUnauthorized(err)) return false;
    if (isHttpError(err) && (err.status === 404 || err.status === 400)) return true;
    return false;
  }
}

async function hasGestorAccess(): Promise<boolean> {
  try {
    await apiClient.get("/api/v1/candidaturas/pendentes-nivel?page=0&size=1", SILENT_REQUEST);
    return true;
  } catch {
    return false;
  }
}

/**
 * Resolve o perfil de acesso priorizando /user/me (fonte de verdade no backend),
 * depois JWT e, por fim, sondagem segura de permissões.
 */
export async function resolveLoginProfile(): Promise<LoginProfile> {
  const meRole = await resolveRoleFromMe();
  if (meRole) {
    return backendRoleToLoginProfile(meRole);
  }

  const jwtRole = resolveRoleFromJwt();
  if (jwtRole) {
    return backendRoleToLoginProfile(jwtRole);
  }

  if (await hasAdminAccess()) return LOGIN_PROFILE.ADMIN;
  if (await hasGestorAccess()) return LOGIN_PROFILE.GESTOR;
  return LOGIN_PROFILE.FREELANCER;
}

/** Revalida o perfil salvo na sessão (útil após deploy ou login com perfil desatualizado). */
export async function refreshLoginProfile(): Promise<LoginProfile | null> {
  if (!getToken()) return null;

  const profile = await resolveLoginProfile();
  saveLoginProfile(profile);
  return profile;
}
