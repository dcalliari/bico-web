import {
  apiClient,
  isForbidden,
  isHttpError,
  isUnauthorized,
} from "@/lib/api/client";
import {
  LOGIN_PROFILE,
  type LoginProfile,
} from "@/lib/constants/auth";

const SILENT_REQUEST = { silent: true } as const;

async function isAdminUser(): Promise<boolean> {
  try {
    await apiClient.patch(
      "/api/v1/admin/00000000-0000-0000-0000-000000000000/role",
      { role: "FREELANCER" },
      SILENT_REQUEST
    );
    return true;
  } catch (err) {
    if (isForbidden(err) || isUnauthorized(err)) return false;
    if (isHttpError(err) && (err.status === 404 || err.status === 400)) return true;
    return false;
  }
}

async function isGestorUser(): Promise<boolean> {
  try {
    await apiClient.get("/api/v1/candidaturas/pendentes-nivel?page=0&size=1", SILENT_REQUEST);
    return true;
  } catch {
    return false;
  }
}

/** Resolve o perfil de acesso com base na role cadastrada no backend. */
export async function resolveLoginProfile(): Promise<LoginProfile> {
  if (await isAdminUser()) return LOGIN_PROFILE.ADMIN;
  if (await isGestorUser()) return LOGIN_PROFILE.GESTOR;
  return LOGIN_PROFILE.FREELANCER;
}
