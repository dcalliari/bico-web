"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { useAuth } from "@/hooks/useAuth";
import { listarMinhasCandidaturas, reenviarCandidatura } from "@/lib/api/client";
import { mapCandidaturaDtoToUi } from "@/lib/mappers/candidatura-to-ui";
import {
  CANDIDATURA_FILTER_ALL,
  CANDIDATURA_STATUS,
  type Candidatura,
  type CandidaturaFilter,
} from "@/types/candidaturas";

export function useCandidaturas() {
  const { isAuthenticated } = useAuth();
  const [activeFilter, setActiveFilter] = useState<CandidaturaFilter>(CANDIDATURA_FILTER_ALL);
  const [candidaturas, setCandidaturas] = useState<Candidatura[]>([]);
  const [loading, setLoading] = useState(true);
  const [reenviandoId, setReenviandoId] = useState<number | null>(null);

  const load = useCallback(async () => {
    if (!isAuthenticated) {
      setCandidaturas([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      const dtos = await listarMinhasCandidaturas({ page: 0, size: 50 });
      setCandidaturas(dtos.map(mapCandidaturaDtoToUi));
    } catch {
      setCandidaturas([]);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    void load();
  }, [load]);

  // Filtro no client sobre a lista completa: mantém os contadores do painel
  // corretos independentemente da aba ativa.
  const filteredCandidaturas = useMemo(() => {
    if (activeFilter === CANDIDATURA_FILTER_ALL) return candidaturas;
    return candidaturas.filter((candidatura) => candidatura.status === activeFilter);
  }, [candidaturas, activeFilter]);

  const stats = useMemo(() => {
    const approved = candidaturas.filter(
      (candidatura) => candidatura.status === CANDIDATURA_STATUS.APROVADO
    ).length;
    const pending = candidaturas.filter(
      (candidatura) => candidatura.status === CANDIDATURA_STATUS.PENDENTE
    ).length;
    const rejected = candidaturas.filter(
      (candidatura) => candidatura.status === CANDIDATURA_STATUS.REPROVADO
    ).length;

    return { approved, pending, rejected };
  }, [candidaturas]);

  const reenviar = useCallback(
    async (id: number) => {
      setReenviandoId(id);
      try {
        await reenviarCandidatura(id);
        await load();
        return true;
      } catch {
        return false;
      } finally {
        setReenviandoId(null);
      }
    },
    [load]
  );

  return {
    activeFilter,
    setActiveFilter,
    filteredCandidaturas,
    stats,
    loading,
    isAuthenticated,
    reenviar,
    reenviandoId,
  };
}
