"use client";

import { useMemo, useState } from "react";
import { CANDIDATURA_FILTER_ALL, CANDIDATURA_STATUS, type CandidaturaFilter } from "@/types/candidaturas";
import { CANDIDATURAS_DATA } from "@/lib/data/candidaturas";

export function useCandidaturas() {
  const [activeFilter, setActiveFilter] = useState<CandidaturaFilter>(CANDIDATURA_FILTER_ALL);

  const filteredCandidaturas = useMemo(
    () =>
      activeFilter === CANDIDATURA_FILTER_ALL
        ? CANDIDATURAS_DATA
        : CANDIDATURAS_DATA.filter((candidatura) => candidatura.status === activeFilter),
    [activeFilter]
  );

  const stats = useMemo(() => {
    const approved = CANDIDATURAS_DATA.filter(
      (candidatura) => candidatura.status === CANDIDATURA_STATUS.APROVADO
    ).length;
    const pending = CANDIDATURAS_DATA.filter(
      (candidatura) => candidatura.status === CANDIDATURA_STATUS.PENDENTE
    ).length;
    const rejected = CANDIDATURAS_DATA.filter(
      (candidatura) => candidatura.status === CANDIDATURA_STATUS.REPROVADO
    ).length;
    const inProgress = CANDIDATURAS_DATA.filter(
      (candidatura) =>
        candidatura.status === CANDIDATURA_STATUS.EM_ANDAMENTO ||
        candidatura.status === CANDIDATURA_STATUS.PENDENTE
    ).length;

    return { approved, pending, rejected, inProgress };
  }, []);

  return {
    activeFilter,
    setActiveFilter,
    filteredCandidaturas,
    stats,
  };
}
