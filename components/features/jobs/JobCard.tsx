'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Job } from "@/types";
import type { BicosFilter } from "@/types/job";
import { BICOS_FILTER } from "@/types/job";
import { Clock, MapPin, Star, Home, Wine, Truck, Briefcase, Monitor, Wrench } from "lucide-react";

import { ModalCard } from "./ModalCard";

interface JobCardProps {
  jobs: Job[];
}

export const getCategoryStyles = (categoria: BicosFilter) => {
  switch (categoria) {
    case BICOS_FILTER.FAXINA:
      return { icon: Home, bg: "bg-blue-100 dark:bg-blue-500/20", text: "text-blue-600 dark:text-blue-500" };
    case BICOS_FILTER.ENTREGAS:
      return { icon: Truck, bg: "bg-orange-100 dark:bg-orange-500/20", text: "text-orange-600 dark:text-orange-500" };
    case BICOS_FILTER.MANUTENCAO:
      return { icon: Wrench, bg: "bg-teal-100 dark:bg-teal-500/20", text: "text-teal-600 dark:text-teal-400" };
    case BICOS_FILTER.TI:
      return { icon: Monitor, bg: "bg-indigo-100 dark:bg-indigo-500/20", text: "text-indigo-600 dark:text-indigo-400" };
    case BICOS_FILTER.EVENTOS:
      return { icon: Wine, bg: "bg-purple-100 dark:bg-purple-500/20", text: "text-purple-600 dark:text-purple-400" };
    case BICOS_FILTER.OUTROS:
    default:
      return { icon: Briefcase, bg: "bg-slate-100 dark:bg-slate-500/20", text: "text-slate-600 dark:text-slate-400" };
  }
};

export function JobCard({ jobs }: JobCardProps) {
  return (
    <div className="container mx-auto px-4 pb-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {jobs.map((job) => {
          const style = getCategoryStyles(job.categoria);
          const IconComponent = style.icon;

          return (
            <Card key={job.id} className="overflow-hidden border border-slate-200 dark:border-[#334155]/50 shadow-sm hover:border-slate-300 dark:hover:border-[#475569] transition-all bg-white dark:bg-[#1E293B] rounded-2xl flex flex-col group">
              <CardContent className="p-5 flex-1">
                {/* Top line: Icon and Price */}
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${style.bg}`}>
                    <IconComponent className={`transition-colors ${style.text}`} size={24} strokeWidth={2} />
                  </div>
                  <span className="text-[#F97316] font-bold text-[15px] tracking-tight">R$ {job.valor.toFixed(2)}</span>
                </div>

                {/* Title and Metadata */}
                <div className="mb-4">
                  <h3 className="font-bold text-[15px] text-slate-900 dark:text-white leading-snug mb-2.5 transition-colors">{job.tipo}</h3>
                  <div className="space-y-1.5 text-[12px] text-slate-500 dark:text-gray-400 font-medium transition-colors">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-slate-400 dark:text-gray-500" />
                      <span className="truncate">{job.bairro}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={13} className="text-slate-400 dark:text-gray-500" />
                      <span>{job.horario}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[13px] text-slate-600 dark:text-gray-400 line-clamp-2 leading-relaxed transition-colors">
                  {job.descricaoCurta.replace(/"/g, '')}
                </p>
              </CardContent>

              {/* Footer */}
              <CardFooter className="p-5 pt-0 flex justify-between items-center mt-auto border-t border-slate-100 dark:border-[#334155]/30 transition-colors">
                <div className="flex items-center gap-2 mt-4">
                  <Avatar className="h-7 w-7 border border-slate-200 dark:border-[#334155]">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${job.usuario}`} />
                    <AvatarFallback className="bg-slate-100 dark:bg-[#0F172A] text-[9px] font-bold text-slate-600 dark:text-gray-300">{job.usuario.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-semibold text-slate-800 dark:text-gray-200 leading-none transition-colors">{job.usuario}</span>
                    <span className="flex items-center gap-0.5 text-[11px] text-slate-500 dark:text-gray-400 font-medium mt-1 transition-colors">
                      {job.avaliacao.toFixed(1)} <Star size={10} className="fill-yellow-500 text-yellow-500" />
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <ModalCard job={job} />
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* --- PAGINAÇÃO --- */}
      <div className="flex justify-center items-center gap-1.5 mt-10 mb-8">
        <button className="w-8 h-8 rounded-md bg-[#2563EB] text-white flex items-center justify-center text-[13px] font-medium shadow-sm shadow-blue-500/20 dark:shadow-blue-900/20">1</button>
        <button className="w-8 h-8 rounded-md text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-[#1E293B] hover:text-slate-900 dark:hover:text-white flex items-center justify-center text-[13px] font-medium transition-colors">2</button>
        <button className="w-8 h-8 rounded-md text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-[#1E293B] hover:text-slate-900 dark:hover:text-white flex items-center justify-center text-[13px] font-medium transition-colors">3</button>
        <span className="w-8 h-8 flex items-center justify-center text-slate-400 dark:text-gray-500 tracking-widest text-xs">...</span>
        <button className="w-8 h-8 rounded-md text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-[#1E293B] hover:text-slate-900 dark:hover:text-white flex items-center justify-center text-[13px] font-medium transition-colors">8</button>
        <button className="w-8 h-8 rounded-md text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-[#1E293B] hover:text-slate-900 dark:hover:text-white flex items-center justify-center text-[13px] font-medium transition-colors border border-transparent hover:border-slate-200 dark:hover:border-[#334155]/50">&gt;</button>
      </div>
    </div>
  );
}
