import { HeroSection } from "@/components/jobs/HeroSection";
import { Categorias } from "@/components/jobs/Categorias";
import { JobCard } from "@/components/jobs/JobCard";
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