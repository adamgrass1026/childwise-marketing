import JsonLd from "@/components/JsonLd";
import HomeNav from "@/components/home/HomeNav";
import HomeHero from "@/components/home/HomeHero";
import Workflow from "@/components/home/Workflow";
import StepSections from "@/components/home/StepSections";
import IncludedGrid from "@/components/home/IncludedGrid";
import CloseBand from "@/components/home/CloseBand";
import HomeFooter from "@/components/home/HomeFooter";

export default function Home() {
  return (
    <div className="bg-[#fafcfe] text-ink font-body">
      <JsonLd />
      <HomeNav />
      <main>
        <HomeHero />
        <Workflow />
        <StepSections />
        <IncludedGrid />
        <CloseBand />
      </main>
      <HomeFooter />
    </div>
  );
}
