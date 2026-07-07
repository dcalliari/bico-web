import { NextResponse, type NextRequest } from "next/server";

import {
  canAccessGestorFromSession,
  getLoginProfileFromToken,
} from "@/lib/auth/gestor-access";
import {
  APP_ROUTE,
  AUTH_PROFILE_COOKIE_NAME,
  AUTH_REDIRECT_QUERY_PARAM,
  AUTH_TOKEN_COOKIE_NAME,
  LOGIN_PROFILE,
  parseLoginProfile,
} from "@/lib/constants/auth";

const CANDIDATURAS_ROUTE = "/candidaturas";

function getTokenFromRequest(request: NextRequest): string | null {
  const raw = request.cookies.get(AUTH_TOKEN_COOKIE_NAME)?.value;
  if (!raw) return null;

  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = getTokenFromRequest(request);
  const profile = parseLoginProfile(request.cookies.get(AUTH_PROFILE_COOKIE_NAME)?.value);

  // Aprovadores não têm tela de candidaturas; a área deles é o painel do gestor.
  if (pathname === CANDIDATURAS_ROUTE || pathname.startsWith(`${CANDIDATURAS_ROUTE}/`)) {
    const sessionProfile = (token ? getLoginProfileFromToken(token) : null) ?? profile;
    if (sessionProfile === LOGIN_PROFILE.GESTOR) {
      return NextResponse.redirect(new URL(APP_ROUTE.GESTOR, request.url));
    }
    return NextResponse.next();
  }

  if (!token) {
    const loginUrl = new URL(APP_ROUTE.LOGIN, request.url);
    loginUrl.searchParams.set(AUTH_REDIRECT_QUERY_PARAM, APP_ROUTE.GESTOR);
    return NextResponse.redirect(loginUrl);
  }

  if (!canAccessGestorFromSession(token, profile)) {
    return NextResponse.redirect(new URL(APP_ROUTE.HOME, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/gestor", "/gestor/:path*", "/candidaturas", "/candidaturas/:path*"],
};
