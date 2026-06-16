import { apiClient } from "@/lib/api/client";

export async function candidatar(jobId: number): Promise<void> {
  await apiClient.post<unknown>(`/api/v1/candidaturas/${jobId}/candidatar`);
}

export type BackendCandidaturaStatus =
  | "PENDENTE"
  | "AGUARDANDO_N2"
  | "AGUARDANDO_N3"
  | "APROVADO"
  | "REJEITADO";

export interface CandidaturasDto {
  id: number;
  status: BackendCandidaturaStatus;
  dataSolicitacao: string; // date-time
  bicos: string;
}

export interface ListCandidaturasParams {
  status?: BackendCandidaturaStatus;
  page?: number;
  size?: number;
}

export async function listarMinhasCandidaturas(
  params: ListCandidaturasParams = {}
): Promise<CandidaturasDto[]> {
  const page = params.page ?? 0;
  const size = params.size ?? 20;

  const searchParams = new URLSearchParams({
    page: String(page),
    size: String(size),
  });

  if (params.status) {
    searchParams.set("status", params.status);
  }

  return apiClient.get<CandidaturasDto[]>(`/api/v1/candidaturas/usuario?${searchParams.toString()}`);
}

