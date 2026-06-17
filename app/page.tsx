"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { HeroSection, DEFAULT_JOB_CITY, JOB_SORT } from "@/components/features/jobs/HeroSection";
import { Categorias } from "@/components/features/jobs/Categorias";
import { JobCard } from "@/components/features/jobs/JobCard";
import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";
import { useAuth } from "@/hooks/useAuth";
import { listBicos, isUnauthorized } from "@/lib/api/client";
import { mapBicoToJob } from "@/lib/mappers/bico-to-job";
import type { Job } from "@/types";
import type { BicosFilter } from "@/types/job";
import type { JobSort } from "@/lib/constants/job-filters";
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
  const [selectedCity, setSelectedCity] = useState<string>(DEFAULT_JOB_CITY);
  const [sortBy, setSortBy] = useState<JobSort>(JOB_SORT.RECENT);
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();

  const loadJobs = useCallback(
    async (city: string) => {
      setLoading(true);

      try {
        const bicos = await listBicos({ city });
        setJobs(bicos.map(mapBicoToJob));
      } catch (err) {
        setJobs([]);
        if (isUnauthorized(err)) {
          toast("Faça login para ver as vagas.", "error");
          return;
        }
        toast("Backend indisponível.", "error");
      } finally {
        setLoading(false);
      }
    },
    [toast]
  );

  useEffect(() => {
    void loadJobs(selectedCity);
  }, [loadJobs, selectedCity, isAuthenticated]);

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
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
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
