import { apiClient } from "@/lib/api/client";
import { getJwtRole } from "@/lib/auth/jwt";
import { LOGIN_PROFILE, type LoginProfile } from "@/lib/constants/auth";
import { backendRoleToLoginProfile } from "@/lib/constants/roles";

const SILENT_REQUEST = { silent: true } as const;

async function resolveBackendRole(): Promise<string | null> {
  const jwtRole = getJwtRole();
  if (jwtRole) return jwtRole;

  try {
    const me = await apiClient.getMe(SILENT_REQUEST);
    if (typeof me.role === "string") return me.role;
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
