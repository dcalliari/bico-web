"use client";

import { useCallback, useEffect, useState } from "react";

import { resolveCurrentUser } from "@/lib/auth/current-user";
import {
  apiClient,
  registrarBico,
  atualizarBico,
  type BicoFormDto,
  type ListBicosDto,
} from "@/lib/api/client";
import { DEFAULT_JOB_CITY_ID } from "@/lib/constants/job-filters";
import { BICOS_FILTER } from "@/lib/constants/job-categories";

function toDatetimeLocalValue(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function toIsoFromDatetimeLocal(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toISOString();
}

export function emptyBicoForm(): BicoFormDto {
  const now = new Date();
  now.setHours(now.getHours() + 2, 0, 0, 0);
  return {
    name: "",
    description: "",
    price: 0,
    bicosFilter: BICOS_FILTER.OUTROS,
    cidadeId: DEFAULT_JOB_CITY_ID,
    dataHoraServico: now.toISOString(),
  };
}

export function bicoToForm(bico: ListBicosDto, cidadeId = DEFAULT_JOB_CITY_ID): BicoFormDto {
  return {
    name: bico.name,
    description: bico.description,
    price: bico.price,
    bicosFilter: bico.bicosFilter,
    cidadeId,
    dataHoraServico: bico.dataHoraServico,
  };
}

export function useVagasGestao(enabled: boolean) {
  const [userId, setUserId] = useState<string | null>(null);
  const [bicos, setBicos] = useState<ListBicosDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setUserId(null);
      return;
    }

    void resolveCurrentUser().then((user) => {
      setUserId(user?.id ? user.id : null);
    });
  }, [enabled]);

  const load = useCallback(async () => {
    if (!enabled) {
      setBicos([]);
      setLoading(false);
      return;
    }

    if (!userId) {
      setBicos([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const data = await apiClient.listBicosByUser(
        userId,
        { page: 0, size: 50 },
        { silent: true }
      );
      setBicos(data);
    } catch {
      setBicos([]);
    } finally {
      setLoading(false);
    }
  }, [enabled, userId]);

  useEffect(() => {
    void load();
  }, [load]);

  async function create(form: BicoFormDto) {
    setSaving(true);
    try {
      await registrarBico({
        ...form,
        dataHoraServico: toIsoFromDatetimeLocal(form.dataHoraServico),
      });
      await load();
      return true;
    } catch {
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function update(bicosId: number, form: BicoFormDto) {
    setSaving(true);
    try {
      await atualizarBico(bicosId, {
        ...form,
        dataHoraServico: toIsoFromDatetimeLocal(form.dataHoraServico),
      });
      await load();
      return true;
    } catch {
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    bicos,
    hasUserId: Boolean(userId),
    loading,
    saving,
    reload: load,
    create,
    update,
    toDatetimeLocalValue,
  };
}
