import {
  canAccessGestorFromSession,
  canAccessGestorFromToken,
  getLoginProfileFromToken,
} from "@/lib/auth/gestor-access";
import { getSafeRedirectPath } from "@/lib/auth/redirect";
import { LOGIN_PROFILE } from "@/lib/constants/auth";

function makeToken(payload: Record<string, unknown>): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${header}.${body}.signature`;
}

describe("gestor-access", () => {
  it("libera gestor para role APROVADOR_N1", () => {
    const token = makeToken({ role: "APROVADOR_N1" });
    expect(getLoginProfileFromToken(token)).toBe(LOGIN_PROFILE.GESTOR);
    expect(canAccessGestorFromToken(token)).toBe(true);
  });

  it("libera gestor para admin", () => {
    const token = makeToken({ role: "ROLE_ADMIN" });
    expect(getLoginProfileFromToken(token)).toBe(LOGIN_PROFILE.ADMIN);
    expect(canAccessGestorFromToken(token)).toBe(true);
  });

  it("bloqueia freelancer", () => {
    const token = makeToken({ role: "FREELANCER" });
    expect(getLoginProfileFromToken(token)).toBe(LOGIN_PROFILE.FREELANCER);
    expect(canAccessGestorFromToken(token)).toBe(false);
  });

  it("libera gestor pelo perfil da sessão quando JWT não traz role", () => {
    const token = makeToken({ sub: "user-1" });
    expect(canAccessGestorFromToken(token)).toBe(false);
    expect(canAccessGestorFromSession(token, LOGIN_PROFILE.GESTOR)).toBe(true);
  });
});

describe("redirect", () => {
  it("aceita caminho interno válido", () => {
    expect(getSafeRedirectPath("/gestor", "/")).toBe("/gestor");
  });

  it("rejeita URL externa", () => {
    expect(getSafeRedirectPath("//evil.com", "/")).toBe("/");
    expect(getSafeRedirectPath("https://evil.com", "/")).toBe("/");
  });
});
