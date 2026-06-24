import { getToken } from "@/lib/api/client";

export interface JwtPayload {
  sub?: string;
  role?: string;
}

function decodeBase64Url(segment: string): string {
  const base64 = segment.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  return atob(padded);
}

export function decodeJwtPayload(token?: string | null): JwtPayload | null {
  const value = token ?? getToken();
  if (!value) return null;

  try {
    const segment = value.split(".")[1];
    if (!segment) return null;
    return JSON.parse(decodeBase64Url(segment)) as JwtPayload;
  } catch {
    return null;
  }
}

export function getJwtSubject(): string | null {
  const sub = decodeJwtPayload()?.sub;
  return typeof sub === "string" ? sub : null;
}

export function getJwtRole(): string | null {
  const role = decodeJwtPayload()?.role;
  return typeof role === "string" ? role : null;
}
