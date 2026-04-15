
import { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { useToast } from "../ui/toast";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Loader2, Star } from "lucide-react";
import { Job } from "@/types";


interface ModalCardProps {
    job: Job;
}

export function ModalCard({ job }: ModalCardProps) {
    const { toast } = useToast();
    const [loadingJobId, setLoadingJobId] = useState<number | null>(null);
    const [openDialogJobId, setOpenDialogJobId] = useState<number | null>(null);

    const API_CALL_SIMULATION_TIMEOUT = 1200

    const handleCandidatura = async (jobId: number, jobTipo: string) => {
        setLoadingJobId(jobId);

        // Simula envio de dados
        await new Promise((resolve) => setTimeout(resolve, API_CALL_SIMULATION_TIMEOUT));

        toast(`Candidatura enviada para "${jobTipo}"!`, "success");
        setLoadingJobId(null);

        // Fecha o modal após sucesso
        setTimeout(() => {
            setOpenDialogJobId(null);
        }, 500);
    };
    return (
        <Dialog open={openDialogJobId === job.id} onOpenChange={(open) => setOpenDialogJobId(open ? job.id : null)}>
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
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <p className=" text-black dark:text-white text-base ">Subtotal (serviço):</p>
                                </div>
                                <span className=" text-black dark:text-white text-base ">R$ {job.valorservico.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <p className=" text-black dark:text-white text-base">Transporte (Acima de 8km)</p>
                                </div>
                                <span className=" text-black dark:text-white text-base">R$ {job.transporte.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center justify-between border-orange-600">
                                <div className="flex items-center">
                                    <p className=" text-black dark:text-white text-base">Taxa da Plataforma</p>
                                </div>
                                <span className=" text-black dark:text-white text-base">- R$ {job.taxaplataforma.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center justify-between font-bold">
                                <p className="text-base text-foreground ">Total</p>
                                <span className="text-foreground text-base">R${job.valor.toFixed(2)}</span>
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