import { getSessionLogin } from "@/lib/auth/session";
import { apiClient, getUserById, type UserDto } from "@/lib/api/client";

const USER_PROFILE_KEY = "bico:user-profile";

interface CachedUserProfile {
  id: string;
  login: string;
  mail: string;
}

function canUseLocalStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getCachedUserProfile(): CachedUserProfile | null {
  if (!canUseLocalStorage()) return null;
  const raw = window.localStorage.getItem(USER_PROFILE_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as CachedUserProfile;
    if (parsed.id && parsed.login) return parsed;
    return null;
  } catch {
    return null;
  }
}

export function saveCachedUserProfile(profile: CachedUserProfile): void {
  if (!canUseLocalStorage()) return;
  window.localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
}

export function clearCachedUserProfile(): void {
  if (!canUseLocalStorage()) return;
  window.localStorage.removeItem(USER_PROFILE_KEY);
}

function toCachedProfile(user: UserDto): CachedUserProfile {
  return { id: user.id, login: user.login, mail: user.mail };
}

export async function resolveCurrentUser(): Promise<UserDto | null> {
  const login = getSessionLogin();
  if (!login) return null;

  const cached = getCachedUserProfile();
  if (cached?.id) {
    try {
      const user = await getUserById(cached.id);
      saveCachedUserProfile(toCachedProfile(user));
      return user;
    } catch {
      clearCachedUserProfile();
    }
  }

  try {
    const users = await apiClient.listUsers({ page: 0, size: 100 }, { silent: true });
    const user = users.find((item) => item.login === login && !item.deletedAt);
    if (user) {
      saveCachedUserProfile(toCachedProfile(user));
      return user;
    }
  } catch {
    // Sem permissão para listar usuários; segue com dados mínimos do JWT.
  }

  return {
    id: "",
    login,
    mail: cached?.mail ?? "",
    createdAt: "",
  };
}
