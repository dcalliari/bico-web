'use client';

import { useState } from "react";
import { useToast } from "@/components/ui/toast";

export function useJobModal(apiTimeout = 1200) {
  const { toast } = useToast();
  const [loadingJobId, setLoadingJobId] = useState<number | null>(null);
  const [openDialogJobId, setOpenDialogJobId] = useState<number | null>(null);

  const openModal = (jobId: number) => setOpenDialogJobId(jobId);
  const closeModal = () => setOpenDialogJobId(null);

  const handleCandidatura = async (jobId: number, jobTipo: string) => {
    setLoadingJobId(jobId);

    await new Promise((resolve) => setTimeout(resolve, apiTimeout));

    toast(`Candidatura enviada para "${jobTipo}"!`, "success");
    setLoadingJobId(null);

    setTimeout(() => {
      closeModal();
    }, 500);
  };

  return {
    loadingJobId,
    openDialogJobId,
    openModal,
    closeModal,
    handleCandidatura,
  };
}