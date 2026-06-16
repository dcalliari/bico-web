import { apiClient } from "@/lib/api/client";

export interface LoginResponseDTO {
  token: string;
}

export interface LoginRequestDTO {
  login: string;
  password: string;
}

/**
 * Faz login no backend e retorna o JWT.
 * O token deve ser persistido pelo caller via `setToken`.
 */
export async function login(request: LoginRequestDTO): Promise<LoginResponseDTO> {
  return apiClient.post<LoginResponseDTO>("/auth/login", request);
}

