import { apiClient } from "@/lib/api/client";
import { getJwtRole } from "@/lib/auth/jwt";
import { LOGIN_PROFILE, type LoginProfile } from "@/lib/constants/auth";
import { backendRoleToLoginProfile } from "@/lib/constants/roles";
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

async function resolveBackendRole(): Promise<string | null> {
  const jwtRole = normalizeRole(getJwtRole());
  if (jwtRole) return jwtRole;

  try {
    const me = await apiClient.getMe(SILENT_REQUEST);
    const role = normalizeRole(me.role);
    if (role) return role;
  } catch {
    // GET /me pode não existir no backend atual; segue para fallback por permissão.
  }

  return null;
}

async function hasGestorAccess(): Promise<boolean> {
  try {
    await apiClient.get("/api/v1/candidaturas/pendentes-nivel?page=0&size=1", SILENT_REQUEST);
    return true;
  } catch {
    return false;
  }
}

/** Resolve o perfil de acesso com base na role do JWT, em /user/me ou via leitura segura. */
export async function resolveLoginProfile(): Promise<LoginProfile> {
  const role = await resolveBackendRole();
  if (role) {
    return backendRoleToLoginProfile(role);
  }

  if (await hasGestorAccess()) return LOGIN_PROFILE.GESTOR;
  return LOGIN_PROFILE.FREELANCER;
}
