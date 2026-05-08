import { NavBar } from "@/components/layout/navbar";
import { Categorias } from "@/components/jobs/category-bar";
import { JobCard } from "@/components/jobs/job-card";
import { apiClient } from "@/lib/api/client";

export default function BicoVagas() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <NavBar />
      <Categorias />
      <JobCard />
    </div>
  );
}