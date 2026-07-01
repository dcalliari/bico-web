"use client";

import { Suspense } from "react";

import { LoginForm } from "@/components/features/auth/LoginForm";
import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300 pb-24">
      <NavBar />
      <main className="container mx-auto px-4 py-10 flex justify-center">
        <Suspense fallback={<div className="w-full max-w-md h-80" />}>
          <LoginForm />
        </Suspense>
      </main>
      <BottomNav />
    </div>
  );
}
