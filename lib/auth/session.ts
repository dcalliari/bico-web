import { getToken } from "@/lib/api/client";

interface JwtPayload {
  sub?: string;
}

export function getSessionLogin(): string | null {
  const token = getToken();
  if (!token) return null;

  try {
    const payloadSegment = token.split(".")[1];
    if (!payloadSegment) return null;

    const payload = JSON.parse(atob(payloadSegment)) as JwtPayload;
    return typeof payload.sub === "string" ? payload.sub : null;
  } catch {
    return null;
  }
}

export function getSessionInitials(login: string): string {
  return login.slice(0, 2).toUpperCase();
}

export function formatSessionDisplayName(login: string): string {
  if (!login) return "";
  return login.charAt(0).toUpperCase() + login.slice(1);
}
