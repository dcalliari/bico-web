'use client'

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Clock, MapPin, Star } from "lucide-react";
import type { Job } from "@/types";

import { ModalCard } from "./modalCard";

interface JobCardProps {
    jobs: Job[];
}

export function JobCard({ jobs }: JobCardProps) {
    return (
        <main className="container mx-auto px-4 pb-10">
            <h2 className="text-xl font-bold mb-6 italic text-blue-900 dark:text-blue-400">
                Bico Vagas: Encontre Trabalho Rápido
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {jobs.map((job) => (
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
                            <ModalCard job={job} />
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </main>

    )
}