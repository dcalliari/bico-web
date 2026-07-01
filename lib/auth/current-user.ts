import { getSessionLogin } from "@/lib/auth/session";
import { apiClient, getUserById, type UserDto, type UserMeDto } from "@/lib/api/client";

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

function userMeToDto(me: UserMeDto): UserDto {
  return {
    id: me.id,
    login: me.login,
    mail: me.mail,
    createdAt: "",
  };
}

export async function resolveCurrentUser(): Promise<UserDto | null> {
  const subject = getSessionLogin();
  if (!subject) return null;

  try {
    const me = await apiClient.getMe({ silent: true });
    const user = userMeToDto(me);
    saveCachedUserProfile(toCachedProfile(user));
    return user;
  } catch {
    // GET /me pode falhar em ambientes legados; segue para fallbacks.
  }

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
    const user = await getUserById(subject);
    saveCachedUserProfile(toCachedProfile(user));
    return user;
  } catch {
    // subject do JWT pode não ser resolvível por id em alguns ambientes.
  }

  try {
    const users = await apiClient.listUsers({ page: 0, size: 100 }, { silent: true });
    const user = users.find(
      (item) => !item.deletedAt && (item.id === subject || item.login === subject)
    );
    if (user) {
      saveCachedUserProfile(toCachedProfile(user));
      return user;
    }
  } catch {
    // Listagem de usuários costuma ser restrita a admin.
  }

  if (cached?.id) {
    return {
      id: cached.id,
      login: cached.login,
      mail: cached.mail,
      createdAt: "",
    };
  }

  // Último recurso: o `sub` do JWT costuma ser o UUID do usuário autenticado.
  return {
    id: subject,
    login: subject,
    mail: "",
    createdAt: "",
  };
}
