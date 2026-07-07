"use client";

import { useCallback, useEffect, useState } from "react";

import {
  apiClient,
  aprovarCandidatura,
  devolverCandidatura,
  rejeitarCandidatura,
  type CandidaturaPendenteDto,
} from "@/lib/api/client";

export function useGestorPendentes(enabled: boolean) {
  const [candidaturas, setCandidaturas] = useState<CandidaturaPendenteDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<number | null>(null);

  const load = useCallback(async () => {
    if (!enabled) {
      setCandidaturas([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const data = await apiClient.listarCandidaturasPendentes(
        { page: 0, size: 50 },
        { silent: true }
      );
      setCandidaturas(data);
    } catch {
      setCandidaturas([]);
    } finally {
      setLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void load();
  }, [load]);

  async function aprovar(id: number) {
    setActionId(id);
    try {
      await aprovarCandidatura(id);
      setCandidaturas((prev) => prev.filter((item) => item.id !== id));
      return true;
    } catch {
      return false;
    } finally {
      setActionId(null);
    }
  }

  async function rejeitar(id: number, motivo: string) {
    setActionId(id);
    try {
      await rejeitarCandidatura(id, motivo);
      setCandidaturas((prev) => prev.filter((item) => item.id !== id));
      return true;
    } catch {
      return false;
    } finally {
      setActionId(null);
    }
  }

  async function devolver(id: number, motivo: string) {
    setActionId(id);
    try {
      await devolverCandidatura(id, motivo);
      setCandidaturas((prev) => prev.filter((item) => item.id !== id));
      return true;
    } catch {
      return false;
    } finally {
      setActionId(null);
    }
  }

  return { candidaturas, loading, actionId, reload: load, aprovar, rejeitar, devolver };
}
