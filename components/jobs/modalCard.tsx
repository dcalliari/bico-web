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
    const {
        loadingJobId,
        openDialogJobId,
        openModal,
        closeModal,
        handleCandidatura,
    } = useJobModal();

    return (
        <Dialog
            open={openDialogJobId === job.id}
            onOpenChange={(isOpen) => (isOpen ? openModal(job.id) : closeModal())}
        >
            <DialogTrigger asChild>
                <Button size="sm" className="h-8 text-[11px] bg-orange-500 hover:bg-orange-600 text-white">
                    Ver detalhes
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-106.25 bg-card">
                <DialogHeader>
                    <DialogTitle className="text-orange-600">Detalhes da Vaga</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-bold">{job.tipo}</h2>
                        <span className="text-xl font-bold text-orange-600">R${job.valor.toFixed(2)}</span>
                    </div>

                    <div className="flex items-center gap-3 bg-muted/50 p-3 rounded-lg">
                        <Avatar>
                            <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150" />
                            <AvatarFallback>MS</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-sm font-bold">Cliente: {job.usuario} Silva</p>
                            <p className="text-xs text-yellow-600 flex items-center gap-1">
                                4.9 <Star size={10} className="fill-yellow-600" /> (12 avaliações)
                            </p>
                        </div>
                    </div>

                    <div className="space-y-2 text-sm text-muted-foreground">
                        <p><strong className="text-foreground">📍 Localização:</strong> {job.bairro}</p>
                        <p><strong className="text-foreground">⏰ Horário:</strong> {job.horario}</p>
                        <p className="pt-2 leading-relaxed">
                            <strong className="text-foreground text-base">Descrição:</strong><br />
                            {job.descricaoLonga}
                        </p>

                        <div className="flex flex-col gap-1">
                            <h1 className="text-foreground text-base font-bold">Resumo dos valores:</h1>

                            <SummaryItem
                                label="Subtotal (serviço):"
                                value={job.valorservico}
                            />

                            <SummaryItem
                                label="Transporte (Acima de 8km)"
                                value={job.transporte}
                            />

                            <SummaryItem
                                label="Taxa da Plataforma"
                                value={job.taxaplataforma}
                                isNegative
                                className="border-orange-600"
                            />

                            <div className="flex items-center justify-between font-bold mt-1">
                                <p className="text-base text-foreground">Total</p>
                                <span className="text-foreground text-base">R$ {job.valor.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button
                            onClick={() => handleCandidatura(job.id, job.tipo)}
                            disabled={loadingJobId === job.id}
                            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
                        >
                            {loadingJobId === job.id ? (
                                <>
                                    <Loader2 size={16} className="mr-2 animate-spin" />
                                    Enviando...
                                </>
                            ) : (
                                "Quero esse Bico"
                            )}
                        </Button>
                        <Button variant="outline" className="flex-1">Compartilhar</Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}