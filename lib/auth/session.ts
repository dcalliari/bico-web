import { getJwtSubject } from "@/lib/auth/jwt";

export function getSessionLogin(): string | null {
  return getJwtSubject();
}

export function getSessionInitials(login: string): string {
  return login.slice(0, 2).toUpperCase();
}

export function formatSessionDisplayName(login: string): string {
  if (!login) return "";
  return login.charAt(0).toUpperCase() + login.slice(1);
}
