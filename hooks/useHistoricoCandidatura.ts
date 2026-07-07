"use client";

import { useCallback, useEffect, useState } from "react";

import { isHttpError } from "@/lib/api/client";
import { mapHistAprovacaoToUi } from "@/lib/mappers/hist-aprovacao-to-ui";
import { fetchHistoricoCandidatura } from "@/services/candidaturas";
import type { HistAprovacaoStep } from "@/types/candidaturas";

interface HistoricoState {
  steps: HistAprovacaoStep[];
  loading: boolean;
  /** Erro real de rede/servidor. */
  error: boolean;
  /** Endpoint/trilha ainda não disponível no backend (404). */
  unavailable: boolean;
}

const INITIAL_STATE: HistoricoState = {
  steps: [],
  loading: false,
  error: false,
  unavailable: false,
};

/** Busca a trilha de aprovação sob demanda (ex.: ao abrir o detalhe). */
export function useHistoricoCandidatura(candidaturaId: number | null, enabled: boolean) {
  const [state, setState] = useState<HistoricoState>(INITIAL_STATE);

  const load = useCallback(async () => {
    if (!enabled || candidaturaId == null) {
      setState(INITIAL_STATE);
      return;
    }

    setState({ ...INITIAL_STATE, loading: true });

    try {
      const dtos = await fetchHistoricoCandidatura(candidaturaId);
      setState({
        steps: mapHistAprovacaoToUi(dtos ?? []),
        loading: false,
        error: false,
        unavailable: false,
      });
    } catch (err) {
      if (isHttpError(err) && err.status === 404) {
        setState({ steps: [], loading: false, error: false, unavailable: true });
        return;
      }
      setState({ steps: [], loading: false, error: true, unavailable: false });
    }
  }, [candidaturaId, enabled]);

  useEffect(() => {
    const doLoad = () => {
      void load();
    };
    doLoad();
  }, [load]);

  return { ...state, reload: load };
}
