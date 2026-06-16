import { apiClient } from "@/lib/api/client";

export type BicosFilter =
  | "FAXINA"
  | "ENTREGAS"
  | "MANUTENCAO"
  | "TI"
  | "EVENTOS"
  | "OUTROS";

export interface ListBicosDto {
  id: number;
  name: string;
  description: string;
  city: string;
  price: number;
  bicosFilter: BicosFilter;
  dataHoraServico: string; // date-time
}

export interface ListBicosParams {
  city?: string;
  page?: number;
  size?: number;
}

export async function listBicos(params: ListBicosParams = {}): Promise<ListBicosDto[]> {
  const city = params.city ?? "Belém";
  const page = params.page ?? 0;
  const size = params.size ?? 10;

  const query = new URLSearchParams({
    city,
    page: String(page),
    size: String(size),
  });

  return apiClient.get<ListBicosDto[]>(`/api/v1/bicos?${query.toString()}`);
}

