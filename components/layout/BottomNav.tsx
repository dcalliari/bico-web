"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Home, LayoutDashboard, Search, User, Headset } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { APP_ROUTE, canAccessGestorRoute, GESTOR_AREA_MENU_LABEL } from "@/lib/constants/auth";

const navItems = [
  { id: "inicio", icon: Home, label: "Inicio", href: "/" },
  { id: "busca", icon: Search, label: "Busca", href: "/" },
  { id: "vagas", icon: FileText, label: "Candidaturas", href: "/candidaturas" },
  { id: "perfil", icon: User, label: "Perfil", href: "/perfil" },
];

// Aprovadores e admin não têm tela de candidaturas: o item vira a área do gestor.
const gestorItem = {
  id: "gestor",
  icon: LayoutDashboard,
  label: GESTOR_AREA_MENU_LABEL,
  href: APP_ROUTE.GESTOR,
};

export function BottomNav() {
  const pathname = usePathname();
  const { loginProfile } = useAuth();
  const isGestor = loginProfile != null && canAccessGestorRoute(loginProfile);
  const items = navItems.map((item) => (item.id === "vagas" && isGestor ? gestorItem : item));

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around px-4 py-2 border-t border-slate-200 dark:border-slate-800/50 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md transition-colors duration-300">
        {items.map(({ id, icon: Icon, label, href }) => {
          const isActive =
            (pathname === "/candidaturas" && id === "vagas") ||
            (pathname === APP_ROUTE.GESTOR && id === "gestor") ||
            (pathname === "/" && id === "inicio") ||
            (pathname === "/perfil" && id === "perfil");

          return (
            <Link
              key={id}
              href={href}
              className={`flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-colors ${
                isActive
                  ? "text-[#F97316]"
                  : "text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px] font-semibold label-category">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Floating Action Button */}
      <button className="fixed bottom-20 md:bottom-6 right-6 md:left-6 md:right-auto w-12 h-12 bg-[#F97316] hover:bg-[#EA580C] rounded-full flex items-center justify-center text-white shadow-lg shadow-orange-500/30 dark:shadow-orange-900/40 transition-transform hover:scale-105 z-50">
        <Headset size={22} />
      </button>

      <div className="h-16 md:hidden" />
    </>
  );
}
