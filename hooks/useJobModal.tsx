'use client';

import { useState } from "react";
import { useToast } from "@/components/ui/toast";
import { candidatar } from "@/services/api/candidaturas";

export function useJobModal(apiTimeout = 1200) {
  const { toast } = useToast();
  const [loadingJobId, setLoadingJobId] = useState<number | null>(null);
  const [openDialogJobId, setOpenDialogJobId] = useState<number | null>(null);

  const openModal = (jobId: number) => setOpenDialogJobId(jobId);
  const closeModal = () => setOpenDialogJobId(null);

  const handleCandidatura = async (jobId: number, jobTipo: string) => {
    setLoadingJobId(jobId);

    try {
      // Mantém o spinner visível por pelo menos `apiTimeout`.
      await Promise.all([
        candidatar(jobId),
        new Promise<void>((resolve) => setTimeout(() => resolve(), apiTimeout)),
      ]);

      toast(`Candidatura enviada para "${jobTipo}"!`, "success");
      setTimeout(() => {
        closeModal();
      }, 500);
    } catch {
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