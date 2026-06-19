"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

import { LoginForm } from "@/components/features/auth/LoginForm";
import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";
import { parseLoginProfile } from "@/lib/constants/auth";

function LoginPageContent() {
  const searchParams = useSearchParams();
  const initialProfile = parseLoginProfile(searchParams.get("perfil"));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300 pb-24">
      <NavBar />
      <main className="container mx-auto px-4 py-10 flex justify-center">
        <LoginForm initialProfile={initialProfile} />
      </main>
      <BottomNav />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] flex items-center justify-center text-sm text-slate-500">
          Carregando...
        </div>
      }
    >
      <LoginPageContent />
    </Suspense>
  );
}
