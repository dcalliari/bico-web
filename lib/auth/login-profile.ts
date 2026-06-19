import {
  apiClient,
  isForbidden,
  isHttpError,
  isUnauthorized,
  listarCandidaturasPendentes,
} from "@/lib/api/client";
import {
  LOGIN_PROFILE,
  type LoginProfile,
} from "@/lib/constants/auth";

async function verifyAdminProfile(): Promise<boolean> {
  try {
    await apiClient.patch("/api/v1/admin/00000000-0000-0000-0000-000000000000/role", {
      role: "FREELANCER",
    });
    return true;
  } catch (err) {
    if (isForbidden(err) || isUnauthorized(err)) return false;
    if (isHttpError(err) && (err.status === 404 || err.status === 400)) return true;
    return false;
  }
}

export async function verifyLoginProfile(profile: LoginProfile): Promise<boolean> {
  switch (profile) {
    case LOGIN_PROFILE.FREELANCER:
      return true;
    case LOGIN_PROFILE.GESTOR:
      try {
        await listarCandidaturasPendentes({ page: 0, size: 1 });
        return true;
      } catch {
        return false;
      }
    case LOGIN_PROFILE.ADMIN:
      return verifyAdminProfile();
    default:
      return false;
  }
}
