"use client";

import Link from "next/link";
import { useState } from "react";
import { FileText, Home, Search, User } from "lucide-react";

const navItems = [
  { id: "inicio", icon: Home, label: "Inicio", href: "/" },
  { id: "busca", icon: Search, label: "Busca", href: "/" },
  { id: "vagas", icon: FileText, label: "Candidaturas", href: "/candidaturas" },
  { id: "perfil", icon: User, label: "Perfil", href: "/" },
];

export function BottomNav() {
  const [activeNav, setActiveNav] = useState("inicio");

  return (
    <>
      <nav className="glass-nav fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around px-4 py-2">
        {navItems.map(({ id, icon: Icon, label, href }) => (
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
    </>
  );
}
