'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardFooter } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { JOB_DATA } from "@/lib/data/jobs";
import CardContent from "@mui/material/CardContent";
import DialogTitle from "@mui/material/DialogTitle";
import { Clock, Loader2, MapPin, Star } from "lucide-react";
import { useState } from "react";



export function JobCard() {
    const { toast } = useToast();
    const [loadingJobId, setLoadingJobId] = useState<number | null>(null);
    const [openDialogJobId, setOpenDialogJobId] = useState<number | null>(null);

    const handleCandidatura = async (jobId: number, jobTipo: string) => {
        setLoadingJobId(jobId);

        // Simula envio de dados
        await new Promise((resolve) => setTimeout(resolve, 1200));

        toast(`Candidatura enviada para "${jobTipo}"!`, "success");
        setLoadingJobId(null);

        // Fecha o modal após sucesso
        setTimeout(() => {
            setOpenDialogJobId(null);
        }, 500);
    };
    return (
        <main className="container mx-auto px-4 pb-10">
            <h2 className="text-xl font-bold mb-6 italic text-blue-900 dark:text-blue-400">
                Bico Vagas: Encontre Trabalho Rápido
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {JOB_DATA.map((job) => (
                    <Card key={job.id} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all bg-card">


                        <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-sm leading-tight">{job.tipo}</h3>
                                <span className="text-orange-600 dark:text-orange-500 font-bold text-sm">R${job.valor.toFixed(2)}</span>
                            </div>

                            <div className="space-y-1 text-[12px] text-muted-foreground">
                                <div className="flex items-center gap-1">
                                    <MapPin size={12} className="text-orange-500" />
                                    <span>{job.bairro}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock size={12} className="text-orange-500" />
                                    <span>{job.horario}</span>
                                </div>
                            </div>

                            <p className="mt-3 text-[12px] text-muted-foreground line-clamp-2 italic">
                                &quot;{job.descricaoCurta}&quot;
                            </p>
                        </CardContent>

                        <CardFooter className="p-4 pt-3 flex justify-between items-center border-t border-muted">
                            <div className="flex items-center gap-1 text-[11px] bg-muted px-2 py-1 rounded">
                                <span>User: <span className="text-blue-700 dark:text-blue-400 font-bold">{job.usuario}</span></span>
                                <span className="flex items-center gap-0.5 ml-2">
                                    {job.avaliacao} <Star size={10} className="fill-yellow-400 text-yellow-400" />
                                </span>
                            </div>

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
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </main>

    )
}