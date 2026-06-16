import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2, Star, Clock, MapPin } from "lucide-react";
import { Job } from "@/types";
import { useJobModal } from "@/hooks/useJobModal";
import { getCategoryStyles } from "./JobCard";

interface ModalCardProps {
    job: Job;
}

export function ModalCard({ job }: ModalCardProps) {
  const { loadingJobId, openDialogJobId, openModal, closeModal, handleCandidatura } =
    useJobModal();
  
  const style = getCategoryStyles(job.categoria);
  const IconComponent = style.icon;

  return (
    <Dialog
      open={openDialogJobId === job.id}
      onOpenChange={(isOpen) => (isOpen ? openModal(job.id) : closeModal())}
    >
      <DialogTrigger asChild>
        <Button size="sm" className="h-8 px-3.5 text-[12px] font-semibold bg-[#F97316] hover:bg-[#EA580C] text-white rounded-lg shadow-sm shadow-orange-500/20 dark:shadow-orange-900/20 group-hover:shadow-orange-500/30 transition-all">
          Ver detalhes &rarr;
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-xl bg-white dark:bg-[#1E293B] border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-2xl" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle className="text-slate-900 dark:text-white text-xl">Detalhes da Vaga</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          <div className="flex justify-between items-start gap-4">
            <div className="flex gap-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${style.bg}`}>
                <IconComponent className={style.text} size={28} strokeWidth={2} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{job.tipo}</h2>
                <div className="flex items-center gap-1.5 mt-2 text-sm text-slate-500 dark:text-gray-400 font-medium">
                  <MapPin size={14} className="text-slate-400 dark:text-gray-500" /> {job.bairro}
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xl font-bold text-[#F97316] tracking-tight block">R$ {job.valor.toFixed(2)}</span>
              <span className="text-xs text-slate-500 dark:text-gray-400 mt-1 flex items-center justify-end gap-1 font-medium"><Clock size={12}/> {job.horario}</span>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-[#0F172A] p-4 rounded-xl border border-slate-200 dark:border-[#334155]/50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-slate-200 dark:border-[#334155]">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${job.usuario}`} />
                  <AvatarFallback className="bg-white dark:bg-[#1E293B] font-bold text-slate-600 dark:text-gray-300">{job.usuario.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Anunciado por {job.usuario}</p>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">Membro desde 2023</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center justify-center gap-1 bg-white dark:bg-[#1E293B] px-2 py-1 rounded-md text-xs font-bold text-yellow-600 dark:text-yellow-500 border border-slate-200 dark:border-[#334155]/50 transition-colors">
                  {job.avaliacao.toFixed(1)} <Star size={12} className="fill-yellow-500 text-yellow-500" />
                </div>
                <span className="text-[10px] text-slate-500 dark:text-gray-500 block mt-1.5 font-medium">({Math.floor(Math.random() * 50) + 5} avaliações)</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-gray-400">Descrição do Serviço</h4>
            <p className="text-sm text-slate-700 dark:text-gray-300 leading-relaxed bg-slate-50 dark:bg-[#0F172A] p-4 rounded-xl border border-slate-200 dark:border-[#334155]/50 transition-colors">
              {job.descricaoLonga}
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              onClick={() => handleCandidatura(job.id, job.tipo)}
              disabled={loadingJobId === job.id}
              className="flex-1 bg-[#F97316] hover:bg-[#EA580C] text-white h-12 text-[15px] font-semibold rounded-xl shadow-lg shadow-orange-500/20 dark:shadow-orange-900/20 transition-all"
            >
              {loadingJobId === job.id ? (
                <>
                  <Loader2 size={18} className="mr-2 animate-spin" />
                  Enviando...
                </>
              ) : (
                "Quero esse Bico"
              )}
            </Button>
            <Button variant="outline" className="flex-1 h-12 border-slate-300 dark:border-[#334155] text-slate-700 dark:text-gray-300 bg-white dark:bg-transparent hover:bg-slate-50 dark:hover:bg-[#334155] hover:text-slate-900 dark:hover:text-white rounded-xl font-medium transition-colors">Compartilhar</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
