import { HeroSection } from "@/components/features/jobs/HeroSection";
import { Categorias } from "@/components/features/jobs/Categorias";
import { JobCard } from "@/components/features/jobs/JobCard";
import { BottomNav } from "@/components/layout/BottomNav";
import { NavBar } from "@/components/layout/NavBar";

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