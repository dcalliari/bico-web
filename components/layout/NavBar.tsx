"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Bell, FileText, LayoutDashboard, Mail, Search, Menu } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { UserMenu } from "@/components/layout/UserMenu";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { ensureAuthCookiesSynced } from "@/lib/auth/auth-cookie";
import {
  APP_ROUTE,
  canAccessGestorRoute,
  GESTOR_AREA_MENU_LABEL,
} from "@/lib/constants/auth";

interface NavBarProps {
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export function NavBar({ searchQuery = "", onSearchChange }: NavBarProps) {
  const { isAuthenticated, isMounted, loginProfile } = useAuth();
  const showSearch = Boolean(onSearchChange);

  // Aprovadores e admin não têm tela de candidaturas: o link vira o acesso
  // à área do gestor (antes escondido no menu do usuário).
  const isGestor = loginProfile != null && canAccessGestorRoute(loginProfile);
  const painelHref = isGestor ? APP_ROUTE.GESTOR : "/candidaturas";
  const painelLabel = isGestor ? GESTOR_AREA_MENU_LABEL : "Candidaturas";
  const PainelIcon = isGestor ? LayoutDashboard : FileText;
  const handlePainelClick = isGestor ? ensureAuthCookiesSynced : undefined;

  return (
    <nav className="p-4 sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800/50 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md transition-colors duration-300">
      <div className="container mx-auto flex flex-col gap-4">
        <div className="flex items-center gap-4 min-[780px]:grid min-[780px]:grid-cols-[auto_minmax(0,1fr)_auto] min-[780px]:items-center min-[780px]:gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 shrink-0 group">
            <span className="text-orange-500 font-bold text-xl md:text-2xl tracking-tight transition-colors group-hover:text-orange-600">Bico</span>
            <span className="text-blue-600 dark:text-blue-500 font-bold text-xl md:text-2xl tracking-tight transition-colors group-hover:text-blue-700 dark:group-hover:text-blue-400">Vagas</span>
            <span className="ml-1.5 text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 px-2 py-0.5 rounded-full inline-block">
              v1.0
            </span>
          </Link>

          {/* Search centered from ~780px upward */}
          {showSearch && (
            <div className="relative hidden min-[780px]:block w-full max-w-2xl justify-self-center">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-gray-400" />
              <Input
                value={searchQuery}
                onChange={(event) => onSearchChange?.(event.target.value)}
                placeholder="Pesquise por serviço ou bairro..."
                className="pl-11 py-5 bg-slate-100 dark:bg-[#1E293B] border-transparent text-slate-900 dark:text-gray-200 placeholder-slate-500 dark:placeholder-gray-400 rounded-full focus-visible:ring-1 focus-visible:ring-orange-500/50 shadow-inner shadow-black/5 dark:shadow-black/10 transition-colors"
              />
            </div>
          )}

          {/* Actions */}
          <div className="ml-auto flex items-center gap-2">
            <Link
              href={painelHref}
              onClick={handlePainelClick}
              className="hidden min-[780px]:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B] transition-colors duration-200 shrink-0"
            >
              <PainelIcon size={16} />
              {painelLabel}
            </Link>

            <div className="hidden min-[780px]:flex items-center gap-2 text-slate-500 dark:text-gray-400 shrink-0">
              <Button asChild variant="ghost" size="icon" className="rounded-full transition-colors">
                <Link href="/mensagens" aria-label="Abrir mensagens" className="hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B]">
                  <Mail size={18} />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="icon" className="rounded-full relative transition-colors">
                <Link href="/notificacoes" aria-label="Abrir notificações" className="hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B]">
                  <Bell size={18} />
                  <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                </Link>
              </Button>

              <div className="flex items-center justify-center">
                <ModeToggle />
              </div>

              {isMounted && isAuthenticated ? (
                <UserMenu />
              ) : isMounted ? (
                <Link
                  href="/login"
                  className="ml-4 px-4 py-2 rounded-full text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                >
                  Entrar
                </Link>
              ) : (
                <span className="ml-4 inline-block h-9 w-20" aria-hidden />
              )}
            </div>

            {/* Hamburger Menu - Visible only below 780px */}
            <div className="flex items-center gap-2 justify-end min-[780px]:hidden">
            {/* Se o usuário estiver logado no mobile, o avatar aparece direto na árvore principal ao lado do menu */}
            {isMounted && isAuthenticated && <UserMenu />}
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full text-slate-600 dark:text-slate-300">
                  <Menu size={24} />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-white dark:bg-[#0F172A] p-6 flex flex-col gap-6">
                <SheetTitle className="text-left text-lg font-bold text-slate-900 dark:text-white border-b pb-4">
                  Navegação
                </SheetTitle>
                
                {/* Mobile Links */}
                <div className="flex flex-col gap-4 mt-4">
                  <Link
                    href={painelHref}
                    onClick={handlePainelClick}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-[#1E293B] transition-colors"
                  >
                    <PainelIcon size={18} />
                    {painelLabel}
                  </Link>
                  
                  <Link
                    href="/mensagens"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-[#1E293B] transition-colors"
                  >
                    <Mail size={18} />
                    Mensagens
                  </Link>

                  <Link
                    href="/notificacoes"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-[#1E293B] transition-colors justify-between"
                  >
                    <span className="flex items-center gap-3">
                      <Bell size={18} />
                      Notificações
                    </span>
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  </Link>
                </div>

                {/* Mobile Footer Area (Theme + Auth) */}
                <div className="mt-auto border-t pt-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">Tema</span>
                  <ModeToggle />
                </div>

                {isMounted && !isAuthenticated && (
                  <Link
                    href="/login"
                    className="w-full text-center px-4 py-3 rounded-full text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                  >
                    Entrar
                  </Link>
                )}
              </SheetContent>
            </Sheet>
          </div>
          </div>
        </div>

        {/* Search Bar below 780px */}
        {showSearch && (
          <div className="relative w-full min-[780px]:hidden">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(event) => onSearchChange?.(event.target.value)}
              placeholder="Pesquise por serviço ou bairro..."
              className="pl-11 py-5 bg-slate-100 dark:bg-[#1E293B] border-transparent text-slate-900 dark:text-gray-200 placeholder-slate-500 dark:placeholder-gray-400 rounded-full focus-visible:ring-1 focus-visible:ring-orange-500/50 shadow-inner shadow-black/5 dark:shadow-black/10 transition-colors"
            />
          </div>
        )}
      </div>
    </nav>
  );
}