"use client";

import { RegisterForm } from "@/components/features/auth/RegisterForm";
import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";

export default function CadastroPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300 pb-24">
      <NavBar />
      <main className="container mx-auto px-4 py-10 flex justify-center">
        <RegisterForm />
      </main>
      <BottomNav />
    </div>
  );
}
