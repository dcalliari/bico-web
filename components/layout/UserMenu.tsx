"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ChevronDown, LayoutDashboard, LogOut, UserRound } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { clearSession } from "@/lib/api/client";
import { ensureAuthCookiesSynced } from "@/lib/auth/auth-cookie";
import {
  APP_ROUTE,
  canAccessGestorRoute,
  GESTOR_AREA_MENU_LABEL,
} from "@/lib/constants/auth";

export function UserMenu() {
  const router = useRouter();
  const { displayName, initials, profileLabel, loginProfile } = useAuth();
  const showGestorArea = loginProfile != null && canAccessGestorRoute(loginProfile);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  function handleLogout() {
    clearSession();
    setOpen(false);
    router.push("/");
  }

  return (
    <div className="relative ml-2 sm:ml-4" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex items-center gap-2 bg-slate-100 dark:bg-[#1E293B] pl-1.5 pr-3 py-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-[#1E293B]/80 transition-colors border border-slate-200 dark:border-slate-700/50 shadow-sm shadow-black/5 dark:shadow-black/20"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <Avatar className="h-7 w-7">
          <AvatarFallback className="bg-slate-200 dark:bg-[#0F172A] text-[10px] font-bold text-slate-600 dark:text-gray-300">
            {initials}
          </AvatarFallback>
        </Avatar>
        <span className="text-sm font-medium text-slate-700 dark:text-gray-200 hidden sm:block">
          {displayName}
        </span>
        <ChevronDown
          size={14}
          className={`text-slate-400 dark:text-gray-400 ml-0.5 hidden sm:block transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1E293B] shadow-lg z-50 overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700/50">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{displayName}</p>
            <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
              {profileLabel ?? "Minha conta"}
            </p>
          </div>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              router.push("/perfil");
            }}
            className="w-full flex items-center gap-2 px-4 py-3 text-sm text-slate-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-[#0F172A] transition-colors"
          >
            <UserRound size={16} />
            Meu perfil
          </button>

          {showGestorArea && (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                ensureAuthCookiesSynced();
                router.push(APP_ROUTE.GESTOR);
              }}
              className="w-full flex items-center gap-2 px-4 py-3 text-sm text-slate-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-[#0F172A] transition-colors"
            >
              <LayoutDashboard size={16} />
              {GESTOR_AREA_MENU_LABEL}
            </button>
          )}

          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 dark:text-red-400 hover:bg-slate-50 dark:hover:bg-[#0F172A] transition-colors"
          >
            <LogOut size={16} />
            Sair
          </button>
        </div>
      )}
    </div>
  );
}
