import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Loader2, Star } from "lucide-react";
import { Job } from "@/types";
import { useJobModal } from "@/app/hooks/useJobModal";
import { SummaryItem } from "./SummaryItem";

interface ModalCardProps {
    job: Job;
}

export function ModalCard({ job }: ModalCardProps) {
  const { loadingJobId, openDialogJobId, openModal, closeModal, handleCandidatura } =
    useJobModal();

  return (
    <Dialog
      open={openDialogJobId === job.id}
      onOpenChange={(isOpen) => (isOpen ? openModal(job.id) : closeModal())}
    >
      <DialogTrigger asChild>
        <button
          className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all duration-200 hover:opacity-90"
          style={{ background: "#f97316", color: "#ffffff" }}
        >
          Ver detalhes
        </button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md bg-surface-container border-outline-variant rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-on-surface font-bold text-lg">
            {job.tipo}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-extrabold text-primary-orange">
              R$ {job.valor.toFixed(2)}
            </span>
            <span className="label-category bg-surface-high text-tertiary border-0 px-2 py-1 rounded-md">
              DISPONIVEL
            </span>
          </div>

          <div className="flex items-center gap-3 bg-surface-high p-3 rounded-xl">
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150" />
              <AvatarFallback className="bg-surface-highest text-on-surface text-xs font-bold">
                {job.usuario.slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-bold text-on-surface">{job.usuario} Silva</p>
              <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                4.9
                <Star size={10} className="fill-yellow-400 text-yellow-400" />
                (12 avaliacoes)
              </p>
            </div>
          </div>

          <div
            className="space-y-2 text-sm text-on-surface-variant"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            <p>
              <span className="text-on-surface font-semibold">📍 Localizacao:</span>{" "}
              {job.bairro}
            </p>
            <p>
              <span className="text-on-surface font-semibold">⏰ Horario:</span>{" "}
              {job.horario}
            </p>
            <p className="pt-1 leading-relaxed italic">&ldquo;{job.descricaoLonga}&rdquo;</p>
          </div>

          <div className="space-y-1">
            <h3 className="text-on-surface font-semibold">Resumo dos valores</h3>
            <SummaryItem label="Subtotal (servico):" value={job.valorservico} />
            <SummaryItem label="Transporte (acima de 8km):" value={job.transporte} />
            <SummaryItem label="Taxa da plataforma:" value={job.taxaplataforma} isNegative />
            <div className="flex items-center justify-between font-bold mt-1 text-on-surface">
              <p>Total</p>
              <span>R$ {job.valor.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              onClick={() => handleCandidatura(job.id, job.tipo)}
              disabled={loadingJobId === job.id}
              className="flex-1 py-3 rounded-xl font-bold text-sm transition-opacity hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2 gradient-amazon-sun"
              style={{ color: "#ffffff" }}
            >
              {loadingJobId === job.id ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Enviando...
                </>
              ) : (
                "Quero esse Bico"
              )}
            </Button>
            <Button
              variant="outline"
              className="flex-1 rounded-xl border-outline-variant text-on-surface hover:bg-surface-high"
            >
              Compartilhar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}