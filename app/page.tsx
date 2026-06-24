"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { HeroSection, DEFAULT_JOB_CITY_ID, JOB_SORT } from "@/components/features/jobs/HeroSection";
import { Categorias } from "@/components/features/jobs/Categorias";
import { JobCard } from "@/components/features/jobs/JobCard";
import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";
import { listBicos, isHttpError } from "@/lib/api/client";
import { mapBicoToJob } from "@/lib/mappers/bico-to-job";
import type { Job } from "@/types";
import type { BicosFilter } from "@/types/job";
import type { JobCityId, JobSort } from "@/lib/constants/job-filters";
import { useToast } from "@/components/ui/toast";
import {
  filterJobsByCategory,
  filterJobsBySearch,
  sortJobs,
} from "@/lib/utils/job-filters";

export default function BicoVagas() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<BicosFilter | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCityId, setSelectedCityId] = useState<JobCityId>(DEFAULT_JOB_CITY_ID);
  const [sortBy, setSortBy] = useState<JobSort>(JOB_SORT.RECENT);
  const { toast } = useToast();

  const loadJobs = useCallback(
    async (cidadeId: JobCityId) => {
      setLoading(true);

      try {
        const bicos = await listBicos({ cidadeId, page: 0, size: 50 });
        setJobs(bicos.map(mapBicoToJob));
      } catch (err) {
        setJobs([]);
        if (isHttpError(err) && err.status === 0) {
          toast("Falha de conexão com o servidor.", "error");
          return;
        }
        toast("Não foi possível carregar as vagas.", "error");
      } finally {
        setLoading(false);
      }
    },
    [toast]
  );

  useEffect(() => {
    void loadJobs(selectedCityId);
  }, [loadJobs, selectedCityId]);

  const displayedJobs = useMemo(() => {
    let result = jobs;
    result = filterJobsByCategory(result, activeCategory);
    result = filterJobsBySearch(result, searchQuery);
    return sortJobs(result, sortBy);
  }, [jobs, activeCategory, searchQuery, sortBy]);

  return (
    <>
      <NavBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <HeroSection
        selectedCityId={selectedCityId}
        onCityChange={setSelectedCityId}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
      <Categorias activeCategory={activeCategory} onChangeCategory={setActiveCategory} />
      {loading ? (
        <p className="container mx-auto px-4 pb-10 text-sm text-muted-foreground">
          Carregando vagas...
        </p>
      ) : displayedJobs.length === 0 ? (
        <p className="container mx-auto px-4 pb-10 text-sm text-muted-foreground">
          Nenhuma vaga encontrada.
        </p>
      ) : (
        <JobCard jobs={displayedJobs} />
      )}
      <BottomNav />
    </>
  );
}
