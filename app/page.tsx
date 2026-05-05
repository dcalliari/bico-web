import { HeroSection } from "@/components/jobs/hero-section";
import { Categorias } from "@/components/jobs/category-bar";
import { JobCard } from "@/components/jobs/job-card";
import { BottomNav } from "@/components/layout/bottom-nav";
import { NavBar } from "@/components/layout/navbar";

export default function BicoVagas() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <Categorias />
      <JobCard />
      <BottomNav />
    </>
  );
}