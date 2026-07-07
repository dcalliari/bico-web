import { listarHistoricoCandidatura, type HistAprovacaoDto } from "@/lib/api/client";
import { USE_MOCK_DATA } from "@/lib/config/mock";
import { getMockHistoricoCandidatura } from "@/lib/data/hist-aprovacao-mock";

/**
 * Ponto único de integração da trilha de aprovação.
 * Com a flag de mock ligada, devolve dados fake; caso contrário, chama a API.
 * A UI/hook/mapper não sabem a origem dos dados — integrar a API real é só
 * desligar `NEXT_PUBLIC_USE_MOCK_DATA`.
 */
export function fetchHistoricoCandidatura(id: number): Promise<HistAprovacaoDto[]> {
  if (USE_MOCK_DATA) {
    return Promise.resolve(getMockHistoricoCandidatura(id));
  }
  return listarHistoricoCandidatura(id, { silent: true });
}
