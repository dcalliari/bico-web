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

interface PendenteCardProps {
  item: CandidaturaPendenteDto;
  actionId: number | null;
  onAprovar: (id: number) => Promise<boolean>;
  onRejeitar: (id: number, motive: string) => Promise<boolean>;
  onDevolver: (id: number, motive: string) => Promise<boolean>;
}

export function PendenteCard({ item, actionId, onAprovar, onRejeitar, onDevolver }: PendenteCardProps) {
  const [showReject, setShowReject] = useState(false);
  const [showReturn, setShowReturn] = useState(false);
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

      {showReject ? (
        <div className="mt-4 flex flex-col gap-2">
          <Input
            value={motive}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMotive(e.target.value)}
            placeholder="Motivo da rejeição"
            className="h-10 rounded-lg border border-input bg-transparent px-3 py-2 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 md:text-sm"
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
      ) : (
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
          <Dialog
            open={showReturn}
            onOpenChange={(open) => {
              setShowReturn(open);
              if (!open) setMotive("");
            }}
          >
            <DialogTrigger asChild>
              <Button type="button" variant="outline" disabled={busy} onClick={() => setShowReturn(true)}>
                Devolver
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg bg-white dark:bg-[#1E293B] border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-2xl">
              <DialogHeader>
                <DialogTitle className="text-slate-900 dark:text-white text-lg">Devolver candidatura</DialogTitle>
                <DialogDescription className="text-slate-500 dark:text-gray-400">Informe o motivo para devolver esta candidatura ao fluxo anterior.</DialogDescription>
              </DialogHeader>
              <form
                className="flex flex-col gap-4 pt-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  void handleDevolver();
                }}
              >
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide" htmlFor={`motive-${item.id}`}>
                  Motivo da devolução
                </label>
                <textarea
                  id={`motive-${item.id}`}
                  value={motive}
                  onChange={(event) => setMotive(event.target.value)}
                  required
                  rows={4}
                  placeholder="Descreva o motivo da devolução"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/50 px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:border-blue-400 focus-visible:ring-2 focus-visible:ring-blue-400/50 dark:focus-visible:border-blue-500 dark:focus-visible:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                />
                <div className="flex gap-2 pt-2">
                  <Button 
                    type="submit" 
                    disabled={busy || !motive.trim()}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg h-10 transition-colors"
                  >
                    {busy ? "Processando..." : "Confirmar devolução"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={busy}
                    onClick={() => setShowReturn(false)}
                    className="flex-1 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg h-10 transition-colors"
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </article>
  );
}
