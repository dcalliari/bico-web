"use client";

import { useEffect, useState } from "react";

import { NavBar } from "@/components/layout/navbar";
import { Categorias } from "@/components/jobs/category-bar";
import { JobCard } from "@/components/jobs/job-card";
import { JOB_DATA } from "@/lib/data/jobs";
import { apiClient } from "@/lib/api/client";
import type { Job } from "@/types";

export default function BicoVagas() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadJobs() {
      try {
        const response = await apiClient.get<Job[]>("/jobs");
        setJobs(response);
      } catch {
        setJobs(JOB_DATA);
      } finally {
        setLoading(false);
      }
    }

    void loadJobs();
  }, []);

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
