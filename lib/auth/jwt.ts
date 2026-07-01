import { getToken } from "@/lib/api/client";
import { normalizeBackendRoleCode } from "@/lib/constants/roles";
import { backendEnumToCode, type BackendEnumObject } from "@/lib/mappers/backend-enum";

export interface JwtPayload {
  sub?: string;
  role?: string | BackendEnumObject;
  roles?: string[];
  authorities?: string[];
  exp?: number;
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

function collectJwtRoleCandidates(payload: JwtPayload): string[] {
  const candidates: string[] = [];

  if (payload.role != null) {
    if (typeof payload.role === "string") {
      candidates.push(payload.role);
    } else {
      const code = backendEnumToCode(payload.role);
      if (code) candidates.push(code);
    }
  }

  if (Array.isArray(payload.roles)) {
    candidates.push(...payload.roles.filter((item): item is string => typeof item === "string"));
  }

  if (Array.isArray(payload.authorities)) {
    candidates.push(...payload.authorities.filter((item): item is string => typeof item === "string"));
  }

  return candidates;
}

export function getJwtRole(): string | null {
  const token = getToken();
  if (!token) return null;
  return getJwtRoleFromToken(token);
}

export function getJwtRoleFromToken(token: string): string | null {
  const payload = decodeJwtPayload(token);
  if (!payload) return null;

  for (const candidate of collectJwtRoleCandidates(payload)) {
    if (candidate.length > 0) {
      return normalizeBackendRoleCode(candidate);
    }
  }

  return null;
}

export function getJwtExpirationSeconds(token: string): number | null {
  const payload = decodeJwtPayload(token);
  if (!payload || typeof payload.exp !== "number") return null;
  return payload.exp;
}
