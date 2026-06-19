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
  [LOGIN_PROFILE.FREELANCER]: "/",
  [LOGIN_PROFILE.GESTOR]: "/gestor",
  [LOGIN_PROFILE.ADMIN]: "/admin",
};

export function parseLoginProfile(value: string | null): LoginProfile {
  if (value === LOGIN_PROFILE.GESTOR) return LOGIN_PROFILE.GESTOR;
  if (value === LOGIN_PROFILE.ADMIN) return LOGIN_PROFILE.ADMIN;
  return LOGIN_PROFILE.FREELANCER;
}

export function getLoginProfileLabel(profile: LoginProfile): string {
  return LOGIN_PROFILE_CONFIG.find((item) => item.id === profile)?.label ?? "Usuário";
}
