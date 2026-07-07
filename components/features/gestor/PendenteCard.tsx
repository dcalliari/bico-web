"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { CandidaturaPendenteDto } from "@/lib/api/client";
import { formatBackendEnum } from "@/lib/mappers/backend-enum";

type MotivoAction = "rejeitar" | "devolver";

interface PendenteCardProps {
  item: CandidaturaPendenteDto;
  actionId: number | null;
  onAprovar: (id: number) => Promise<boolean>;
  onRejeitar: (id: number, motivo: string) => Promise<boolean>;
  onDevolver: (id: number, motivo: string) => Promise<boolean>;
}

const MOTIVO_ACTION_CONFIG: Record<
  MotivoAction,
  { placeholder: string; confirmLabel: string }
> = {
  rejeitar: { placeholder: "Motivo da rejeição", confirmLabel: "Confirmar rejeição" },
  devolver: { placeholder: "Motivo da devolução", confirmLabel: "Confirmar devolução" },
};

export function PendenteCard({ item, actionId, onAprovar, onRejeitar, onDevolver }: PendenteCardProps) {
  const [motivoAction, setMotivoAction] = useState<MotivoAction | null>(null);
  const [motivo, setMotivo] = useState("");
  const busy = actionId === item.id;

  async function handleAprovar() {
    await onAprovar(item.id);
  }

  async function handleConfirmarMotivo() {
    if (!motivoAction || !motivo.trim()) return;
    const action = motivoAction === "rejeitar" ? onRejeitar : onDevolver;
    const ok = await action(item.id, motivo.trim());
    if (ok) {
      setMotivoAction(null);
      setMotivo("");
    }
  }

  async function handleDevolver() {
    if (!motive.trim()) return;
    const ok = await onDevolver(item.id, motive.trim());
    if (ok) {
      setShowReturn(false);
      setMotive("");
    }
  }

  return (
    <article className="rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1E293B] p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-slate-900 dark:text-white">{item.bicos}</h2>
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

      {motivoAction === null ? (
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
            variant="outline"
            disabled={busy}
            onClick={() => setMotivoAction("devolver")}
            className="border-amber-500 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10"
          >
            Devolver
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={busy}
            onClick={() => setMotivoAction("rejeitar")}
          >
            Rejeitar
          </Button>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-2">
          <Input
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            placeholder={MOTIVO_ACTION_CONFIG[motivoAction].placeholder}
            className={AUTH_INPUT_CLASSNAME}
          />
          <div className="flex gap-2">
            <Button
              type="button"
              variant="destructive"
              disabled={busy || !motivo.trim()}
              onClick={() => void handleConfirmarMotivo()}
            >
              {MOTIVO_ACTION_CONFIG[motivoAction].confirmLabel}
            </Button>
            <Button type="button" variant="outline" disabled={busy} onClick={() => setMotivoAction(null)}>
              Cancelar
            </Button>
          </div>
        </div>
      )}
    </article>
  );
}
