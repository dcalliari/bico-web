"use client";

import { useEffect, useState } from "react";

import { NavBar } from "@/components/layout/navbar";
import { Categorias } from "@/components/jobs/category-bar";
import { JobCard } from "@/components/jobs/job-card";
import { listBicos } from "@/services/api/bicos";
import { mapBicoToJob } from "@/lib/mappers/bico-to-job";
import type { Job } from "@/types";
import { useToast } from "@/components/ui/toast";
import { JOB_DATA } from "@/lib/data/jobs";

export default function BicoVagas() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function loadJobs() {
      try {
        const bicos = await listBicos();
        setJobs(bicos.map(mapBicoToJob));
      } catch {
        setJobs(JOB_DATA);
        toast("Sem acesso ao backend. Mostrando dados de exemplo.", "error");
      } finally {
        setLoading(false);
      }
    }

    void loadJobs();
  }, [toast]);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <NavBar />
      <Categorias />
      {loading ? (
        <p className="container mx-auto px-4 pb-10 text-sm text-muted-foreground">
          Carregando vagas...
        </p>
      ) : (
        <JobCard jobs={jobs} />
      )}
    </div>
  );
}
