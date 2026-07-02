"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { useAuth } from "@/hooks/useAuth";
import { listarMinhasCandidaturas } from "@/lib/api/client";
import { mapFilterToBackendStatus } from "@/lib/mappers/candidatura-filter";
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

  useEffect(() => {
    async function loadCandidaturas() {
      if (!isAuthenticated) {
        setCandidaturas([]);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const backendStatus = mapFilterToBackendStatus(activeFilter);
        const dtos = await listarMinhasCandidaturas({
          page: 0,
          size: 50,
          status: backendStatus,
        });

        setCandidaturas(dtos.map(mapCandidaturaDtoToUi));
      } catch {
        setCandidaturas([]);
      } finally {
        setLoading(false);
      }
    }

    setLoading(true);

    try {
      const dtos = await listarMinhasCandidaturas({
        page: 0,
        size: 50,
      });
      setCandidaturas(dtos.map(mapCandidaturaDtoToUi));
    } catch {
      setCandidaturas([]);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    void loadCandidaturas();
  }, [loadCandidaturas]);

  const reenviar = useCallback(async (id: number) => {
    setReenviandoId(id);
    try {
      await reenviarCandidatura(id);
      setCandidaturas((prev) =>
        prev.map((candidatura) =>
          candidatura.id === id
            ? { ...candidatura, status: CANDIDATURA_STATUS.PENDENTE, motivo: undefined }
            : candidatura
        )
      );
      return true;
    } catch {
      return false;
    } finally {
      setReenviandoId(null);
    }
  }, []);

  const filteredCandidaturas = useMemo(
    () => filterCandidaturasByTab(candidaturas, activeFilter),
    [candidaturas, activeFilter]
  );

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
