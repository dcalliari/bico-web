"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { HeroSection, DEFAULT_JOB_CITY, JOB_SORT } from "@/components/features/jobs/HeroSection";
import { Categorias } from "@/components/features/jobs/Categorias";
import { JobCard } from "@/components/features/jobs/JobCard";
import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";
import { listBicos, isAuthenticated, isUnauthorized } from "@/lib/api/client";
import { mapBicoToJob } from "@/lib/mappers/bico-to-job";
import type { Job } from "@/types";
import type { BicosFilter } from "@/types/job";
import type { JobSort } from "@/lib/constants/job-filters";
import { useToast } from "@/components/ui/toast";
import { JOB_DATA } from "@/lib/data/jobs";
import {
  filterJobsByCategory,
  filterJobsByCity,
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

  const loadJobs = useCallback(
    async (city: string) => {
      setLoading(true);

      if (!isAuthenticated()) {
        setJobs(filterJobsByCity(JOB_DATA, city));
        setLoading(false);
        return;
      }

      try {
        const bicos = await listBicos({ city });
        setJobs(bicos.map(mapBicoToJob));
      } catch (err) {
        if (isUnauthorized(err)) {
          setJobs(filterJobsByCity(JOB_DATA, city));
          return;
        }

        setJobs(filterJobsByCity(JOB_DATA, city));
        toast("Backend indisponível. Mostrando dados de exemplo.", "error");
      } finally {
        setLoading(false);
      }
    },
    [toast]
  );

  useEffect(() => {
    void loadJobs(selectedCity);
  }, [loadJobs, selectedCity]);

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
