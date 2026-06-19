'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useToast } from "@/components/ui/toast";
import { useAuth } from "@/hooks/useAuth";
import { candidatar, isForbidden, isHttpError, isUnauthorized } from "@/lib/api/client";

export function useJobModal(apiTimeout = 1200) {
  const router = useRouter();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [loadingJobId, setLoadingJobId] = useState<number | null>(null);
  const [openDialogJobId, setOpenDialogJobId] = useState<number | null>(null);

  const openModal = (jobId: number) => setOpenDialogJobId(jobId);
  const closeModal = () => setOpenDialogJobId(null);

  const handleCandidatura = async (jobId: number, jobTipo: string) => {
    if (!isAuthenticated) {
      toast("Faça login para se candidatar.", "error");
      router.push("/login");
      return;
    }

    setLoadingJobId(jobId);

    try {
      await Promise.all([
        candidatar(jobId),
        new Promise<void>((resolve) => setTimeout(() => resolve(), apiTimeout)),
      ]);

      toast(`Candidatura enviada para "${jobTipo}"!`, "success");
      setTimeout(() => {
        closeModal();
      }, 500);
    } catch (err) {
      if (isUnauthorized(err)) {
        toast("Sessão expirada. Faça login novamente.", "error");
        router.push("/login");
        return;
      }
      if (isForbidden(err)) {
        toast("Sua conta não tem permissão para se candidatar.", "error");
        return;
      }
      if (isHttpError(err) && err.status === 400) {
        toast("Você já se candidatou a esta vaga.", "error");
        return;
      }
      toast("Erro ao enviar candidatura. Tente novamente.", "error");
    } finally {
      setLoadingJobId(null);
    }
  };

  return {
    loadingJobId,
    openDialogJobId,
    openModal,
    closeModal,
    handleCandidatura,
  };
}
