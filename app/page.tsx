"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { HeroSection } from "@/components/features/jobs/HeroSection";
import { Categorias } from "@/components/features/jobs/Categorias";
import { JobCard } from "@/components/features/jobs/JobCard";
import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";
import { listBicos } from "@/services/api/bicos";
import { mapBicoToJob } from "@/lib/mappers/bico-to-job";
import type { Job } from "@/types";
import { useToast } from "@/components/ui/toast";
import { JOB_DATA } from "@/lib/data/jobs";
import { getToken, isUnauthorized } from "@/lib/api/client";

export default function BicoVagas() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function loadJobs() {
      if (!getToken()) {
        toast("Faça login para ver as vagas do backend.", "error");
        router.push("/login");
        setLoading(false);
        return;
      }

      try {
        const bicos = await listBicos();
        setJobs(bicos.map(mapBicoToJob));
      } catch (err) {
        if (isUnauthorized(err)) {
          toast("Sua sessão expirou. Faça login novamente.", "error");
          return;
        }

        setJobs(JOB_DATA);
        toast("Backend indisponível. Mostrando dados de exemplo.", "error");
      } finally {
        setLoading(false);
      }
    }

    void loadJobs();
  }, [toast, router]);

  return (
    <>
      <NavBar />
      <HeroSection />
      <Categorias />
      {loading ? (
        <p className="container mx-auto px-4 pb-10 text-sm text-muted-foreground">
          Carregando vagas...
        </p>
      ) : (
        <JobCard jobs={jobs} />
      )}
      <BottomNav />
    </>
  );
}
