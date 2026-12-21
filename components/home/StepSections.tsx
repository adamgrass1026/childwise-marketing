import Image from "next/image";
import StepSection from "./StepSection";
import FadeIn from "./FadeIn";

export default function StepSections() {
  return (
    <>
      {/* Step 1 doubles as the nav's workflow anchor; #attendance kept inside */}
      <StepSection
        id="workflow"
        anchorId="attendance"
        tone="white"
        num={1}
        label="Attendance"
        heading="Attendance forecasts itself—your way."
        body="Parents submit weekly hours in the app or a browser link. Or ChildWise's predictive attendance model forecasts it from your own check-in history—no parent entry required. Pick the path that fits each family."
        bullets={[
          "Parent-submitted hours, updated week by week",
          "Predictive attendance with no entry from anyone",
        ]}
        imageSide="right"
        image={
          <Image
            src="/images/parent-usual-hours.png"
            alt="Parent app usual hours"
            width={900}
            height={1584}
            className="h-[520px] w-auto rounded-[22px] border border-[#e4eef6] shadow-[0_18px_44px_rgba(13,27,42,.14)]"
          />
        }
      />
      <StepSection
        id="schedule"
        tone="ocean"
        num={2}
        label="The schedule"
        heading="A ratio-compliant staff schedule. Built automatically."
        body="From either path, ChildWise writes next week's schedule for every room inside your state's ratios, each teacher's qualifications, overtime limits, and approved time off. The director reviews and publishes."
        bullets={[
          "Flags the one shift it can't cover, and says why",
          "Teachers see their own week on their phone; the room schedule prints",
        ]}
        imageSide="left"
        image={
          <Image
            src="/images/teacher-schedule-mobile-clean.png"
            alt="Teacher's weekly schedule on a phone"
            width={729}
            height={1362}
            className="h-[520px] w-auto rounded-[22px] border border-white/[.15] shadow-[0_18px_44px_rgba(0,0,0,.35)]"
          />
        }
      />
      <StepSection
        id="teachers"
        tone="lightblue"
        num={3}
        label="Observations"
        heading="Drafted for the teacher. The teacher decides."
        body="A photo or a quick voice note becomes a draft observation, mapped to your state's learning standards. Teachers review and approve every observation before it's saved or shared."
        bullets={["Approved observations build each child's portfolio"]}
        imageSide="right"
        image={
          <Image
            src="/images/observations-review-drafts-nosidebar.png"
            alt="Teacher reviewing drafted observations"
            width={1502}
            height={971}
            className="w-full h-auto rounded-2xl border border-[#e4eef6] shadow-[0_18px_44px_rgba(13,27,42,.12)]"
          />
        }
      />
      {/* Step 4: no Heritage Hollow parent-app day-update capture exists in the
          repo, so per spec the text spans the section — no substitutes. */}
      <section id="families" className="bg-white">
        <div className="max-w-[1440px] mx-auto px-[72px] py-11 max-[900px]:px-6">
          <FadeIn className="max-w-[720px]">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex items-center justify-center w-[26px] h-[26px] rounded-full font-heading font-bold text-sm bg-primary text-white">
                4
              </span>
              <span className="font-heading font-bold text-[13px] tracking-[.14em] uppercase text-primary">
                Families
              </span>
            </div>
            <h2 className="font-heading font-bold text-[38px] leading-[1.15] tracking-[-.02em] mb-4 text-ink max-[900px]:text-3xl">
              Families see their own child&apos;s day.
            </h2>
            <p className="text-lg leading-[1.55] text-[#2c3d50]">
              Once a teacher approves an observation, the family receives it
              with photos and the daily report, in the app or a browser link.
              Messages and alerts travel the same way.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
