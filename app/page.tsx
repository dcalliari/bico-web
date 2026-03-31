"use client";

import { useState } from "react";
import {
  Search,
  MapPin,
  Clock,
  Star,
  Bell,
  Mail,
  Loader2,
  Sparkles,
  ChevronRight,
  Home,
  FileText,
  User,
} from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { JOB_DATA } from "@/lib/data/jobs";
import { useToast } from "@/components/ui/toast";

const CATEGORIES = [
  { label: "FAXINA", emoji: "🧹" },
  { label: "ENTREGAS", emoji: "📦" },
  { label: "MANUTENÇÃO", emoji: "🔧" },
  { label: "TI", emoji: "💻" },
  { label: "EVENTOS", emoji: "🎉" },
  { label: "CULINÁRIA", emoji: "🍳" },
  { label: "CUIDADOS", emoji: "❤️" },
];

export default function BicoVagas() {
  const { toast } = useToast();
  const [loadingJobId, setLoadingJobId] = useState<number | null>(null);
  const [openDialogJobId, setOpenDialogJobId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState("inicio");

  const handleCandidatura = async (jobId: number, jobTipo: string) => {
    setLoadingJobId(jobId);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    toast(`Candidatura enviada para "${jobTipo}"!`, "success");
    setLoadingJobId(null);
    setTimeout(() => setOpenDialogJobId(null), 500);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface transition-colors duration-300">

      {/* ── NAVBAR GLASSMORPHISM ── */}
      <nav className="glass-nav sticky top-0 z-50 px-6 py-3">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">

          {/* Logo */}
          <div className="flex items-center gap-1 shrink-0">
            <span
              className="font-extrabold text-2xl tracking-tight"
              style={{ color: "#f97316" }}
            >
              Bico
            </span>
            <span className="font-extrabold text-2xl tracking-tight text-on-surface">
              Vagas
            </span>
            <span className="ml-1.5 text-xs font-bold label-category text-tertiary bg-surface-high px-2 py-0.5 rounded-full">
              BELÉM PA
            </span>
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-md hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
            <Input
              placeholder="Pesquise por serviço ou bairro..."
              className="pl-10 bg-surface-high border-0 text-on-surface placeholder:text-on-surface-variant focus:bg-surface-highest transition-colors duration-200 rounded-xl"
            />
          </div>

          {/* Candidaturas nav link - desktop */}
          <Link
            href="/candidaturas"
            className="hidden lg:flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-high transition-all duration-200 shrink-0"
          >
            <FileText size={16} />
            Candidaturas
          </Link>

          {/* Actions */}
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
            <div className="flex items-center gap-2 cursor-pointer group">
              <Avatar className="h-8 w-8 ring-2 ring-primary-container/40">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback className="bg-surface-high text-on-surface text-xs font-bold">
                  DG
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-semibold hidden sm:inline text-on-surface group-hover:text-primary transition-colors">
                Daniel G.
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="bg-surface-low">
        <div className="max-w-[1280px] mx-auto px-6 py-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={16} style={{ color: "#f97316" }} />
              <span className="label-category text-on-surface-variant tracking-widest">
                OPORTUNIDADES EM BELÉM DO PARÁ
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-on-surface mb-4">
              Encontre seu{" "}
              <span
                className="italic"
                style={{ color: "#f97316" }}
              >
                Bico Perfeito
              </span>
            </h1>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-8" style={{ fontFamily: "var(--font-manrope)" }}>
              Conectando os melhores talentos de Belém a oportunidades imediatas.
              Ganhe dinheiro extra com o que você faz de melhor.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                className="gradient-amazon-sun text-white font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity text-sm border-0"
                style={{ color: "#552100" }}
              >
                Explorar Vagas
                <ChevronRight className="ml-1" size={16} />
              </Button>
              <Button
                variant="outline"
                className="border-outline-variant text-on-surface hover:bg-surface-high rounded-xl px-8 py-3 text-sm"
              >
                Publicar um Bico
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORY BAR ── */}
      <div className="bg-surface sticky top-[57px] z-40 border-b border-outline-variant/30">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex gap-2 py-3 overflow-x-auto scroll-snap-x no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.label}
                onClick={() =>
                  setActiveCategory(
                    activeCategory === cat.label ? null : cat.label
                  )
                }
                className={`scroll-snap-start shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold label-category transition-all duration-200 ${
                  activeCategory === cat.label
                    ? "text-on-primary"
                    : "bg-surface-high text-on-surface-variant hover:bg-surface-highest hover:text-on-surface"
                }`}
                style={
                  activeCategory === cat.label
                    ? { background: "#f97316", color: "#ffffff" }
                    : {}
                }
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── JOB GRID ── */}
      <main className="bg-surface-low">
        <div className="max-w-[1280px] mx-auto px-6 py-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold italic text-on-surface">
              Bicos Disponíveis{" "}
              <span className="not-italic text-on-surface-variant text-base font-normal">
                ({JOB_DATA.length} oportunidades)
              </span>
            </h2>
            <Badge
              className="label-category text-tertiary bg-surface-high border-0 px-3 py-1"
            >
              HOJE
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {JOB_DATA.map((job) => (
              <div
                key={job.id}
                className="group bg-surface-high rounded-2xl p-5 transition-all duration-300 hover:bg-surface-highest shadow-ambient cursor-pointer flex flex-col border border-outline-variant"
                style={{
                  transition:
                    "background-color 0.25s, box-shadow 0.25s, border-color 0.25s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "rgba(249, 115, 22, 0.55)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "";
                }}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <span className="label-category text-on-surface-variant block mb-1">
                      {job.tipo.split(" ")[0].toUpperCase()}
                    </span>
                    <h3 className="font-bold text-on-surface text-base leading-snug">
                      {job.tipo}
                    </h3>
                  </div>
                  <span
                    className="ml-3 shrink-0 font-extrabold text-base"
                    style={{ color: "#f97316" }}
                  >
                    R${job.valor.toFixed(0)}
                  </span>
                </div>

                {/* Description */}
                <p className="text-on-surface-variant text-sm leading-relaxed italic line-clamp-2 flex-1 mb-4" style={{ fontFamily: "var(--font-manrope)" }}>
                  &ldquo;{job.descricaoCurta}&rdquo;
                </p>

                {/* Meta */}
                <div className="flex flex-col gap-1.5 mb-4">
                  <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                    <MapPin size={12} style={{ color: "#f97316" }} />
                    <span>{job.bairro}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                    <Clock size={12} style={{ color: "#f97316" }} />
                    <span>{job.horario}</span>
                  </div>
                </div>

                {/* Footer */}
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

                  <Dialog
                    open={openDialogJobId === job.id}
                    onOpenChange={(open) =>
                      setOpenDialogJobId(open ? job.id : null)
                    }
                  >
                    <DialogTrigger asChild>
                      <button
                        className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all duration-200 hover:opacity-90"
                        style={{
                          background: "#f97316",
                          color: "#ffffff",
                        }}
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
                        {/* Value badge */}
                        <div className="flex items-center justify-between">
                          <span
                            className="text-2xl font-extrabold"
                            style={{ color: "#f97316" }}
                          >
                            R$ {job.valor.toFixed(2)}
                          </span>
                          <Badge className="label-category bg-surface-high text-tertiary border-0">
                            DISPONÍVEL
                          </Badge>
                        </div>

                        {/* Client info */}
                        <div className="flex items-center gap-3 bg-surface-high p-3 rounded-xl">
                          <Avatar className="h-9 w-9">
                            <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150" />
                            <AvatarFallback className="bg-surface-highest text-on-surface text-xs font-bold">
                              {job.usuario.slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-bold text-on-surface">
                              {job.usuario} Silva
                            </p>
                            <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                              4.9
                              <Star size={10} className="fill-yellow-400 text-yellow-400" />
                              (12 avaliações)
                            </p>
                          </div>
                        </div>

                        {/* Details */}
                        <div
                          className="space-y-2 text-sm text-on-surface-variant"
                          style={{ fontFamily: "var(--font-manrope)" }}
                        >
                          <p>
                            <span className="text-on-surface font-semibold">
                              📍 Localização:
                            </span>{" "}
                            {job.bairro}
                          </p>
                          <p>
                            <span className="text-on-surface font-semibold">
                              ⏰ Horário:
                            </span>{" "}
                            {job.horario}
                          </p>
                          <p className="pt-1 leading-relaxed italic">
                            &ldquo;{job.descricaoLonga}&rdquo;
                          </p>
                        </div>

                        {/* CTA */}
                        <div className="flex gap-3 pt-2">
                          <button
                            onClick={() =>
                              handleCandidatura(job.id, job.tipo)
                            }
                            disabled={loadingJobId === job.id}
                            className="flex-1 py-3 rounded-xl font-bold text-sm transition-opacity hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
                            style={{
                              background: "#f97316",
                              color: "#ffffff",
                            }}
                          >
                            {loadingJobId === job.id ? (
                              <>
                                <Loader2 size={16} className="animate-spin" />
                                Enviando...
                              </>
                            ) : (
                              "Quero esse Bico 🤙"
                            )}
                          </button>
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
                </div>
              </div>
            ))}
          </div>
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
            <span className="text-[10px] font-semibold label-category">
              {label}
            </span>
          </Link>
        ))}
      </nav>

      {/* Bottom padding for mobile nav */}
      <div className="h-16 md:hidden" />
    </div>
  );
}