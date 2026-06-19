"use client";

import { useEffect, useMemo, useState } from "react";

import { useAuth } from "@/hooks/useAuth";
import { listarMinhasCandidaturas } from "@/lib/api/client";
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

  useEffect(() => {
    async function loadCandidaturas() {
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
    }

    void loadCandidaturas();
  }, [isAuthenticated]);

  const filteredCandidaturas = useMemo(
    () =>
      activeFilter === CANDIDATURA_FILTER_ALL
        ? candidaturas
        : candidaturas.filter((candidatura) => candidatura.status === activeFilter),
    [activeFilter, candidaturas]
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
    const inProgress = candidaturas.filter(
      (candidatura) =>
        candidatura.status === CANDIDATURA_STATUS.EM_ANDAMENTO ||
        candidatura.status === CANDIDATURA_STATUS.PENDENTE
    ).length;

    return { approved, pending, rejected, inProgress };
  }, [candidaturas]);

  return {
    activeFilter,
    setActiveFilter,
    filteredCandidaturas,
    stats,
    loading,
    isAuthenticated,
  };
}
