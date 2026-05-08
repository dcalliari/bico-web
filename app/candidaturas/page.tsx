"use client";

import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Clock,
  ChevronRight,
  MapPin,
  Star,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { NavBar } from "@/components/layout/navbar";
import { BottomNav } from "@/components/layout/bottom-nav";

const STATUS = {
  APROVADO: "aprovado",
  REPROVADO: "reprovado",
  PENDENTE: "pendente",
  EM_ANDAMENTO: "em_andamento",
} as const;

type StatusType = (typeof STATUS)[keyof typeof STATUS];

interface Candidatura {
  id: number;
  vaga: string;
  empresa: string;
  bairro: string;
  valor: number;
  data: string;
  status: StatusType;
  motivo?: string;
  avaliacao?: number;
}

const CANDIDATURAS: Candidatura[] = [
  {
    id: 1,
    vaga: "Garçom para Jantar",
    empresa: "Buffet Amazônia Prime",
    bairro: "Nazaré, Belém",
    valor: 200,
    data: "Hoje, 20h",
    status: STATUS.EM_ANDAMENTO,
    avaliacao: 4.9,
  },
  {
    id: 2,
    vaga: "Entregador Rápido",
    empresa: "Açaí do Porto",
    bairro: "Ver-o-Peso, Belém",
    valor: 80,
    data: "Ontem",
    status: STATUS.REPROVADO,
    motivo:
      "A vaga exigia disponibilidade imediata e experiência prévia com entregas em dias de chuva. Candidato não preencheu os requisitos de logística.",
  },
  {
    id: 3,
    vaga: "Artesão/Vendedor",
    empresa: "Feira de Artesanato",
    bairro: "Estação das Docas",
    valor: 120,
    data: "Amanhã, 09h",
    status: STATUS.APROVADO,
    avaliacao: 5.0,
  },
  {
    id: 4,
    vaga: "Recepcionista de Evento",
    empresa: "Hangar Convenções",
    bairro: "Av. Almirante Barroso",
    valor: 180,
    data: "Sáb, 14h",
    status: STATUS.PENDENTE,
    avaliacao: 4.7,
  },
  {
    id: 5,
    vaga: "Fotógrafo de Eventos",
    empresa: "Estúdio Marajó",
    bairro: "Umarizal, Belém",
    valor: 350,
    data: "Dom, 18h",
    status: STATUS.APROVADO,
    avaliacao: 5.0,
  },
  {
    id: 6,
    vaga: "Bartender Profissional",
    empresa: "Clube do Remo",
    bairro: "Doca do Ver-o-Peso",
    valor: 250,
    data: "Há 3 dias",
    status: STATUS.PENDENTE,
    avaliacao: 4.8,
  },
];

const STATUS_CONFIG: Record<
  StatusType,
  { label: string; icon: typeof CheckCircle2; colorClass: string; bgClass: string }
> = {
  aprovado: {
    label: "APROVADO",
    icon: CheckCircle2,
    colorClass: "text-green-600 dark:text-green-500",
    bgClass: "bg-green-100 dark:bg-green-500/20",
  },
  reprovado: {
    label: "REPROVADO",
    icon: XCircle,
    colorClass: "text-red-600 dark:text-red-500",
    bgClass: "bg-red-100 dark:bg-red-500/20",
  },
  pendente: {
    label: "EM ANÁLISE",
    icon: Clock,
    colorClass: "text-slate-600 dark:text-gray-400",
    bgClass: "bg-slate-100 dark:bg-slate-700/50",
  },
  em_andamento: {
    label: "EM ANDAMENTO",
    icon: Clock,
    colorClass: "text-[#2563EB] dark:text-[#3B82F6]",
    bgClass: "bg-blue-100 dark:bg-blue-500/20",
  },
};

const FILTER_TABS = [
  { label: "Todas", value: "todas" },
  { label: "Em Andamento", value: STATUS.EM_ANDAMENTO },
  { label: "Aprovadas", value: STATUS.APROVADO },
  { label: "Em Análise", value: STATUS.PENDENTE },
  { label: "Reprovadas", value: STATUS.REPROVADO },
] as const;

type FilterType = (typeof FILTER_TABS)[number]["value"];

export default function MinhasCandidaturas() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("todas");

  const filtered =
    activeFilter === "todas"
      ? CANDIDATURAS
      : CANDIDATURAS.filter((c) => c.status === activeFilter);

  const totalEmCurso = CANDIDATURAS.filter(
    (c) => c.status === STATUS.EM_ANDAMENTO || c.status === STATUS.PENDENTE
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300 pb-24">
      <NavBar />

      {/* ── HEADER ── */}
      <section className="container mx-auto px-4 mt-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 mt-2">
          <div>
            <span className="text-xs font-bold tracking-widest text-slate-500 dark:text-gray-400 uppercase block mb-3 transition-colors">
              MEU PAINEL
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight transition-colors">
              Minhas <span className="italic text-[#F97316]">Candidaturas</span>
            </h1>
            <p className="text-slate-500 dark:text-gray-400 mt-2 text-base transition-colors">
              Você possui <strong className="text-slate-900 dark:text-white transition-colors">{totalEmCurso} bicos</strong> em andamento na região de Belém.
            </p>
          </div>

          {/* Stats cards */}
          <div className="flex gap-3 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            {[
              { label: "Aprovadas", count: CANDIDATURAS.filter((c) => c.status === STATUS.APROVADO).length, color: "text-green-600 dark:text-green-500" },
              { label: "Em Análise", count: CANDIDATURAS.filter((c) => c.status === STATUS.PENDENTE).length, color: "text-[#2563EB] dark:text-[#3B82F6]" },
              { label: "Reprovadas", count: CANDIDATURAS.filter((c) => c.status === STATUS.REPROVADO).length, color: "text-red-600 dark:text-red-500" },
            ].map(({ label, count, color }) => (
              <div key={label} className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/50 rounded-2xl px-5 py-3 text-center min-w-[80px] shadow-sm dark:shadow-none transition-colors">
                <p className={`text-2xl font-extrabold ${color}`}>{count}</p>
                <p className="text-[10px] font-bold text-slate-500 dark:text-gray-400 mt-0.5 uppercase tracking-wider">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FILTER TABS ── */}
      <div className="container mx-auto px-4 sticky top-[73px] md:top-[88px] z-40 bg-slate-50/80 dark:bg-[#0F172A]/80 backdrop-blur-md">
        <div className="flex gap-2 sm:gap-3 py-6 overflow-x-auto no-scrollbar items-center">
          {FILTER_TABS.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setActiveFilter(value)}
              className={`px-5 py-2 rounded-full font-medium text-sm whitespace-nowrap transition-colors ${
                activeFilter === value
                  ? "bg-[#2563EB] text-white shadow-sm shadow-blue-900/20 hover:bg-blue-700"
                  : "bg-white dark:bg-[#1E293B] text-slate-600 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-[#334155] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700/30 shadow-sm dark:shadow-none"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── LIST ── */}
      <main className="container mx-auto px-4 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-bold text-slate-800 dark:text-gray-200 transition-colors">
            {filtered.length} resultado{filtered.length !== 1 ? "s" : ""}
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {filtered.map((candidatura) => {
            const cfg = STATUS_CONFIG[candidatura.status];
            const Icon = cfg.icon;
            const isReprovado = candidatura.status === STATUS.REPROVADO;

            return (
              <div
                key={candidatura.id}
                className={`group bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#334155]/50 rounded-2xl p-5 shadow-sm hover:border-slate-300 dark:hover:border-[#475569] transition-all flex flex-col ${
                  isReprovado ? "opacity-70 hover:opacity-90" : ""
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  {/* Avatar */}
                  <Avatar className="h-12 w-12 shrink-0 border border-slate-200 dark:border-[#334155]">
                    <AvatarFallback className="bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-gray-300 text-base font-bold transition-colors">
                      {candidatura.empresa.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-slate-900 dark:text-white text-[15px] leading-snug transition-colors">
                        {candidatura.vaga}
                      </h3>
                      <span
                        className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider ${cfg.colorClass} ${cfg.bgClass}`}
                      >
                        <Icon size={10} />
                        {cfg.label}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-slate-600 dark:text-gray-400 mb-2 transition-colors">
                      {candidatura.empresa}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 dark:text-gray-400 transition-colors">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={13} className="text-slate-400 dark:text-gray-500" />
                        {candidatura.bairro}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} className="text-slate-400 dark:text-gray-500" />
                        {candidatura.data}
                      </span>
                      {candidatura.avaliacao && (
                        <span className="flex items-center gap-1">
                          <Star size={11} className="fill-yellow-500 text-yellow-500" />
                          {candidatura.avaliacao}
                        </span>
                      )}
                    </div>

                    {/* Motivo reprovação */}
                    {isReprovado && candidatura.motivo && (
                      <div className="mt-3 p-3 bg-slate-50 dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-[#334155]/50 transition-colors">
                        <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed transition-colors">
                          &ldquo;{candidatura.motivo}&rdquo;
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Value + Action */}
                  <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-2 shrink-0">
                    <span className="text-[17px] font-extrabold text-[#F97316] tracking-tight tabular-nums">
                      R$ {candidatura.valor.toFixed(2)}
                    </span>
                    {!isReprovado && (
                      <button className="flex items-center gap-1 h-8 px-3.5 text-[12px] font-semibold bg-[#F97316] hover:bg-[#EA580C] text-white rounded-lg shadow-sm shadow-orange-500/20 dark:shadow-orange-900/20 group-hover:shadow-orange-500/30 transition-all">
                        Detalhes
                        <ChevronRight size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-4xl mb-3">🤷</p>
            <p className="text-slate-900 dark:text-white font-bold text-lg transition-colors">Nenhum resultado</p>
            <p className="text-slate-500 dark:text-gray-400 text-sm mt-1 transition-colors">
              Tente outro filtro ou{" "}
              <Link href="/" className="text-[#2563EB] hover:underline font-semibold">
                explore novas vagas
              </Link>
              .
            </p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
