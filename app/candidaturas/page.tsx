"use client";

import { useEffect, useState } from "react";
import {
  Home,
  Search,
  FileText,
  User,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronRight,
  MapPin,
  Star,
  Bell,
  Mail,
} from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";

import {
  listarMinhasCandidaturas,
  type BackendCandidaturaStatus,
} from "@/services/api/candidaturas";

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

const DEFAULT_BAIRRO = "Belém, PA";

function mapBackendStatusToUi(status: BackendCandidaturaStatus): StatusType {
  switch (status) {
    case "APROVADO":
      return STATUS.APROVADO;
    case "REJEITADO":
      return STATUS.REPROVADO;
    case "PENDENTE":
      return STATUS.PENDENTE;
    case "AGUARDANDO_N2":
    case "AGUARDANDO_N3":
      return STATUS.EM_ANDAMENTO;
    default:
      return STATUS.PENDENTE;
  }
}

function formatBackendDate(dateTime: string): string {
  const date = new Date(dateTime);
  if (Number.isNaN(date.getTime())) return dateTime;
  return date.toLocaleString("pt-BR");
}

const STATUS_CONFIG: Record<
  StatusType,
  { label: string; icon: typeof CheckCircle2; colorClass: string; bgClass: string }
> = {
  aprovado: {
    label: "APROVADO",
    icon: CheckCircle2,
    colorClass: "text-tertiary",
    bgClass: "bg-surface-high",
  },
  reprovado: {
    label: "REPROVADO",
    icon: XCircle,
    colorClass: "text-destructive",
    bgClass: "bg-surface-high",
  },
  pendente: {
    label: "EM ANÁLISE",
    icon: Clock,
    colorClass: "text-on-surface-variant",
    bgClass: "bg-surface-high",
  },
  em_andamento: {
    label: "EM ANDAMENTO",
    icon: Clock,
    colorClass: "text-primary",
    bgClass: "bg-surface-high",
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
  const [activeNav, setActiveNav] = useState("vagas");
  const [activeFilter, setActiveFilter] = useState<FilterType>("todas");
  const [candidaturas, setCandidaturas] = useState<Candidatura[]>(CANDIDATURAS);
  const { toast } = useToast();

  useEffect(() => {
    async function loadCandidaturas() {
      try {
        const dtos = await listarMinhasCandidaturas({ page: 0, size: 50 });

        setCandidaturas(
          dtos.map((dto) => ({
            id: dto.id,
            vaga: dto.bicos,
            empresa: dto.bicos,
            bairro: DEFAULT_BAIRRO,
            valor: 0,
            data: formatBackendDate(dto.dataSolicitacao),
            status: mapBackendStatusToUi(dto.status),
          }))
        );
      } catch {
        toast("Sem acesso ao backend. Mostrando dados de exemplo.", "error");
      }
    }

    void loadCandidaturas();
  }, [toast]);

  const filtered =
    activeFilter === "todas"
      ? candidaturas
      : candidaturas.filter((c) => c.status === activeFilter);

  const totalEmCurso = candidaturas.filter(
    (c) => c.status === STATUS.EM_ANDAMENTO || c.status === STATUS.PENDENTE
  ).length;

  return (
    <div className="min-h-screen bg-surface text-on-surface transition-colors duration-300">

      {/* ── NAVBAR ── */}
      <nav className="glass-nav sticky top-0 z-50 px-6 py-3">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-1 shrink-0">
            <span className="font-extrabold text-2xl tracking-tight" style={{ color: "#f97316" }}>
              Bico
            </span>
            <span className="font-extrabold text-2xl tracking-tight text-on-surface">
              Vagas
            </span>
            <span className="ml-1.5 text-xs font-bold label-category text-tertiary bg-surface-high px-2 py-0.5 rounded-full">
              BELÉM PA
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-on-surface-variant hover:text-on-surface hover:bg-surface-high rounded-xl"
            >
              <Mail size={18} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-on-surface-variant hover:text-on-surface hover:bg-surface-high rounded-xl"
            >
              <Bell size={18} />
            </Button>
            <ModeToggle />
            <div className="w-px h-6 bg-outline-variant mx-1" />
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8 ring-2 ring-primary-container/40">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback className="bg-surface-high text-on-surface text-xs font-bold">
                  DG
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-semibold hidden sm:inline text-on-surface">
                Daniel G.
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* ── HEADER ── */}
      <section className="bg-surface-low">
        <div className="max-w-[1280px] mx-auto px-6 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="label-category text-on-surface-variant tracking-widest block mb-3">
                MEU PAINEL
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-on-surface leading-tight">
                Minhas{" "}
                <span
                  className="italic"
                  style={{ color: "#f97316" }}
                >
                  Candidaturas
                </span>
              </h1>
              <p
                className="text-on-surface-variant mt-2 text-base"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Você possui{" "}
                <strong className="text-on-surface">{totalEmCurso} bicos</strong>{" "}
                em andamento na região de Belém.
              </p>
            </div>

            {/* Stats cards */}
            <div className="flex gap-3">
              {[
                { label: "Aprovadas", count: candidaturas.filter((c) => c.status === STATUS.APROVADO).length, color: "text-tertiary" },
                { label: "Em Análise", count: candidaturas.filter((c) => c.status === STATUS.PENDENTE).length, color: "text-primary" },
                { label: "Reprovadas", count: candidaturas.filter((c) => c.status === STATUS.REPROVADO).length, color: "text-destructive" },
              ].map(({ label, count, color }) => (
                <div key={label} className="bg-surface-high rounded-2xl px-4 py-3 text-center min-w-[72px]">
                  <p className={`text-2xl font-extrabold ${color}`}>{count}</p>
                  <p className="label-category text-on-surface-variant mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FILTER TABS ── */}
      <div className="bg-surface sticky top-[57px] z-40 border-b border-outline-variant/30">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex gap-2 py-3 overflow-x-auto no-scrollbar">
            {FILTER_TABS.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setActiveFilter(value)}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold label-category transition-all duration-200 ${
                  activeFilter === value
                    ? "text-on-primary"
                    : "bg-surface-high text-on-surface-variant hover:bg-surface-highest hover:text-on-surface"
                }`}
                style={
                  activeFilter === value
                    ? { background: "#f97316", color: "#ffffff" }
                    : {}
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── LIST ── */}
      <main className="bg-surface-low">
        <div className="max-w-[1280px] mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-bold text-on-surface italic">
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
                  className={`group bg-surface-high rounded-2xl p-5 transition-all duration-300 hover:bg-surface-highest ${
                    isReprovado ? "opacity-70 hover:opacity-90" : ""
                  }`}
                  style={{
                    outline: "1px solid transparent",
                    transition: "background-color 0.25s, outline-color 0.25s",
                  }}
                  onMouseEnter={(e) =>
                    !isReprovado &&
                    ((e.currentTarget as HTMLDivElement).style.outlineColor =
                      "rgba(249, 115, 22, 0.30)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLDivElement).style.outlineColor =
                      "transparent")
                  }
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    {/* Avatar */}
                    <Avatar className="h-12 w-12 shrink-0">
                      <AvatarFallback className="bg-surface-highest text-on-surface text-base font-bold">
                        {candidatura.empresa.slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-bold text-on-surface text-base leading-snug">
                          {candidatura.vaga}
                        </h3>
                        <span
                          className={`flex items-center gap-1 label-category px-2 py-0.5 rounded-full text-[10px] ${cfg.colorClass} ${cfg.bgClass}`}
                        >
                          <Icon size={10} />
                          {cfg.label}
                        </span>
                      </div>

                      <p className="text-sm font-semibold text-on-surface-variant mb-2">
                        {candidatura.empresa}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-on-surface-variant">
                        <span className="flex items-center gap-1">
                          <MapPin size={11} style={{ color: "#f97316" }} />
                          {candidatura.bairro}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={11} style={{ color: "#f97316" }} />
                          {candidatura.data}
                        </span>
                        {candidatura.avaliacao && (
                          <span className="flex items-center gap-1">
                            <Star size={11} className="fill-yellow-400 text-yellow-400" />
                            {candidatura.avaliacao}
                          </span>
                        )}
                      </div>

                      {/* Motivo reprovação */}
                      {isReprovado && candidatura.motivo && (
                        <div className="mt-3 p-3 bg-surface-lowest rounded-xl border border-outline-variant">
                          <p
                            className="text-xs text-on-surface-variant italic leading-relaxed"
                            style={{ fontFamily: "var(--font-manrope)" }}
                          >
                            &ldquo;{candidatura.motivo}&rdquo;
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Value + Action */}
                    <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-2 shrink-0">
                      <span
                        className="text-xl font-extrabold tabular-nums"
                        style={{ color: "#f97316" }}
                      >
                        R${candidatura.valor}
                      </span>
                      {!isReprovado && (
                        <button
                          className="flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity"
                          style={{
                            background: "#f97316",
                            color: "#ffffff",
                          }}
                        >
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
              <p className="text-on-surface font-bold text-lg">Nenhum resultado</p>
              <p className="text-on-surface-variant text-sm mt-1">
                Tente outro filtro ou{" "}
                <Link href="/" className="text-primary hover:underline font-semibold">
                  explore novas vagas
                </Link>
                .
              </p>
            </div>
          )}
        </div>
      </main>

      {/* ── BOTTOM NAV (mobile) ── */}
      <nav className="glass-nav fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around px-4 py-2">
        {[
          { id: "inicio", icon: Home, label: "Início", href: "/" },
          { id: "busca", icon: Search, label: "Busca", href: "/" },
          { id: "vagas", icon: FileText, label: "Candidaturas", href: "/candidaturas" },
          { id: "perfil", icon: User, label: "Perfil", href: "/" },
        ].map(({ id, icon: Icon, label, href }) => (
          <Link
            key={id}
            href={href}
            onClick={() => setActiveNav(id)}
            className={`flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-colors ${
              activeNav === id
                ? "text-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <Icon size={20} />
            <span className="text-[10px] font-semibold label-category">{label}</span>
          </Link>
        ))}
      </nav>

      <div className="h-16 md:hidden" />
    </div>
  );
}
