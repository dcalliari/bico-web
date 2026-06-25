"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CandidaturaPendenteDto } from "@/lib/api/client";
import { formatBackendEnum } from "@/lib/mappers/backend-enum";
import { AUTH_INPUT_CLASSNAME } from "@/lib/constants/forms";

interface PendenteCardProps {
  item: CandidaturaPendenteDto;
  actionId: number | null;
  onAprovar: (id: number) => Promise<boolean>;
  onRejeitar: (id: number, motive: string) => Promise<boolean>;
}

export function PendenteCard({ item, actionId, onAprovar, onRejeitar }: PendenteCardProps) {
  const [showReject, setShowReject] = useState(false);
  const [motive, setMotive] = useState("");
  const busy = actionId === item.id;

  async function handleAprovar() {
    await onAprovar(item.id);
  }

  async function handleRejeitar() {
    if (!motive.trim()) return;
    const ok = await onRejeitar(item.id, motive.trim());
    if (ok) {
      setShowReject(false);
      setMotive("");
    }
  }

  return (
    <article className="rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-slate-900 dark:text-white">{item.bico}</h2>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
            {item.bicoTipo} · candidato: {item.user}
          </p>
        </div>
        <span className="rounded-full bg-blue-100 dark:bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
          {formatBackendEnum(item.status)}
        </span>
      </div>

      <p className="mt-3 text-sm font-medium text-orange-600 dark:text-orange-400">
        R$ {Number(item.bicoValor).toFixed(2)}
      </p>

      {!showReject ? (
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            disabled={busy}
            onClick={() => void handleAprovar()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            {busy ? "Processando..." : "Aprovar"}
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={busy}
            onClick={() => setShowReject(true)}
          >
            Rejeitar
          </Button>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-2">
          <Input
            value={motive}
            onChange={(e) => setMotive(e.target.value)}
            placeholder="Motivo da rejeição"
            className={AUTH_INPUT_CLASSNAME}
          />
          <div className="flex gap-2">
            <Button type="button" variant="destructive" disabled={busy} onClick={() => void handleRejeitar()}>
              Confirmar rejeição
            </Button>
            <Button type="button" variant="outline" disabled={busy} onClick={() => setShowReject(false)}>
              Cancelar
            </Button>
          </div>
        </div>
      )}
    </article>
  );
}
