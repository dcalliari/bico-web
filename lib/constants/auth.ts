export const APP_ROUTE = {
  HOME: "/",
  LOGIN: "/login",
  GESTOR: "/gestor",
} as const;

export const AUTH_TOKEN_STORAGE_KEY = "bico:jwt-token";
/** Nome sem `:` — RFC 6265 não permite dois-pontos em cookie-name. */
export const AUTH_TOKEN_COOKIE_NAME = "bico_jwt_token";
export const AUTH_PROFILE_COOKIE_NAME = "bico_login_profile";
export const AUTH_REDIRECT_QUERY_PARAM = "redirect";
export const GESTOR_AREA_MENU_LABEL = "Área do gestor";

export const LOGIN_PROFILE = {
  FREELANCER: "freelancer",
  GESTOR: "gestor",
  ADMIN: "admin",
} as const;

export type LoginProfile = (typeof LOGIN_PROFILE)[keyof typeof LOGIN_PROFILE];

export const LOGIN_PROFILE_CONFIG: ReadonlyArray<{
  id: LoginProfile;
  label: string;
  description: string;
}> = [
  {
    id: LOGIN_PROFILE.FREELANCER,
    label: "Profissional",
    description: "Candidatar-se a vagas e acompanhar propostas",
  },
  {
    id: LOGIN_PROFILE.GESTOR,
    label: "Gestor de vagas",
    description: "Analisar candidaturas e gerenciar publicações",
  },
  {
    id: LOGIN_PROFILE.ADMIN,
    label: "Administrador",
    description: "Administrar usuários e configurações do sistema",
  },
];

export const LOGIN_PROFILE_ROUTES: Record<LoginProfile, string> = {
  [LOGIN_PROFILE.FREELANCER]: APP_ROUTE.HOME,
  [LOGIN_PROFILE.GESTOR]: APP_ROUTE.GESTOR,
  [LOGIN_PROFILE.ADMIN]: APP_ROUTE.GESTOR,
};

export function getLoginProfileLabel(profile: LoginProfile): string {
  return LOGIN_PROFILE_CONFIG.find((item) => item.id === profile)?.label ?? "Usuário";
}

export function canAccessGestorRoute(profile: LoginProfile): boolean {
  return profile === LOGIN_PROFILE.GESTOR || profile === LOGIN_PROFILE.ADMIN;
}

export function canAccessRoute(profile: LoginProfile, path: string): boolean {
  if (path === APP_ROUTE.GESTOR || path.startsWith(`${APP_ROUTE.GESTOR}/`)) {
    return canAccessGestorRoute(profile);
  }
  return true;
}

export function parseLoginProfile(value: string | null | undefined): LoginProfile | null {
  if (value === LOGIN_PROFILE.FREELANCER || value === LOGIN_PROFILE.GESTOR || value === LOGIN_PROFILE.ADMIN) {
    return value;
  }
  return null;
}
