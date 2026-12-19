import JsonLd from "@/components/JsonLd";
import HomeNav from "@/components/home/HomeNav";
import HomeHero from "@/components/home/HomeHero";
import Workflow from "@/components/home/Workflow";
import IncludedGrid from "@/components/home/IncludedGrid";
import AttendanceScheduling from "@/components/home/AttendanceScheduling";
import TeachersSection from "@/components/home/TeachersSection";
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
        <IncludedGrid />
        <AttendanceScheduling />
        <TeachersSection />
        <CloseBand />
      </main>
      <HomeFooter />
    </div>
  );
}
