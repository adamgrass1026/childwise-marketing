import JsonLd from "@/components/JsonLd";
import HomeNav from "@/components/home/HomeNav";
import HomeHero from "@/components/home/HomeHero";
import StepSections from "@/components/home/StepSections";
import BillingCallout from "@/components/home/BillingCallout";
import FamiliesSection from "@/components/home/FamiliesSection";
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
        <StepSections />
        <BillingCallout />
        <FamiliesSection />
        <IncludedGrid />
        <CloseBand />
      </main>
      <HomeFooter />
    </div>
  );
}
