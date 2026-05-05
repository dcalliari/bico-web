'use client'

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { JOB_DATA } from "@/lib/data/jobs";
import { Clock, MapPin, Star } from "lucide-react";

import { ModalCard } from "./modalCard";

export function JobCard() {
  return (
    <main className="bg-surface-low">
      <div className="max-w-[1280px] mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold italic text-on-surface">
            Bicos Disponiveis{" "}
            <span className="not-italic text-on-surface-variant text-base font-normal">
              ({JOB_DATA.length} oportunidades)
            </span>
          </h2>
          <Badge className="label-category text-tertiary bg-surface-high border-0 px-3 py-1">
            HOJE
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {JOB_DATA.map((job) => (
            <div
              key={job.id}
              className="group bg-surface-high rounded-2xl p-5 transition-all duration-300 hover:bg-surface-highest shadow-ambient flex flex-col border border-outline-variant"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <span className="label-category text-on-surface-variant block mb-1">
                    {job.tipo.split(" ")[0].toUpperCase()}
                  </span>
                  <h3 className="font-bold text-on-surface text-base leading-snug">
                    {job.tipo}
                  </h3>
                </div>
                <span className="ml-3 shrink-0 font-extrabold text-base text-primary-orange">
                  R${job.valor.toFixed(0)}
                </span>
              </div>

              <p
                className="text-on-surface-variant text-sm leading-relaxed italic line-clamp-2 flex-1 mb-4"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                &ldquo;{job.descricaoCurta}&rdquo;
              </p>

              <div className="flex flex-col gap-1.5 mb-4">
                <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                  <MapPin size={12} className="text-primary-orange" />
                  <span>{job.bairro}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                  <Clock size={12} className="text-primary-orange" />
                  <span>{job.horario}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-outline-variant">
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="bg-surface-highest text-on-surface text-[10px] font-bold">
                      {job.usuario.slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-[11px] font-semibold text-on-surface leading-none">
                      {job.usuario}
                    </p>
                    <p className="flex items-center gap-0.5 text-[10px] text-on-surface-variant mt-0.5">
                      {job.avaliacao}
                      <Star size={9} className="fill-yellow-400 text-yellow-400 ml-0.5" />
                    </p>
                  </div>
                </div>
                <ModalCard job={job} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}