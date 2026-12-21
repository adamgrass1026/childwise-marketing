import Image from "next/image";
import StepSection from "./StepSection";
import FadeIn from "./FadeIn";

export default function StepSections() {
  return (
    <>
      {/* Combined step 1: attendance + schedule on one Ocean band. Carries the
          nav's #workflow target plus the legacy #attendance/#schedule anchors. */}
      <section id="workflow" className="bg-primary">
        <span id="attendance" aria-hidden="true" />
        <span id="schedule" aria-hidden="true" />
        <div className="max-w-[1440px] mx-auto px-[72px] py-11 grid grid-cols-2 gap-9 items-center max-[900px]:grid-cols-1 max-[900px]:px-6">
          <FadeIn className="max-[900px]:order-1">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex items-center justify-center w-[26px] h-[26px] rounded-full font-heading font-bold text-sm bg-white text-primary">
                1
              </span>
              <span className="font-heading font-bold text-[13px] tracking-[.14em] uppercase text-white">
                Attendance and the schedule
              </span>
            </div>
            <h2 className="font-heading font-bold text-[38px] leading-[1.15] tracking-[-.02em] mb-4 text-white max-[900px]:text-3xl">
              Attendance forecasts itself—and builds next week&apos;s
              schedule.
            </h2>
            <p className="text-lg leading-[1.55] text-white">
              Parents submit weekly hours in the app or a browser link, or
              ChildWise&apos;s predictive attendance model forecasts it from
              your own check-in history—no parent entry required. From either
              path, ChildWise writes a ratio-compliant staff schedule for
              every room inside your state&apos;s ratios, teacher
              qualifications, overtime limits, and approved time off. The
              director reviews and publishes.
            </p>
            <ul className="mt-[18px] list-none p-0">
              {[
                "Flags the one shift it can't cover, and says why",
                "Teachers see their own week on their phone; the room schedule prints",
              ].map((b) => (
                <li
                  key={b}
                  className="relative text-[17px] leading-[1.45] py-2 pl-7 text-white before:content-[''] before:absolute before:left-0 before:top-3.5 before:w-3 before:h-3 before:rounded-full before:bg-white"
                >
                  {b}
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn
            delay={120}
            className="flex gap-6 justify-center items-end max-[900px]:order-2 max-[560px]:flex-col max-[560px]:items-center"
          >
            <Image
              src="/images/parent-usual-hours.png"
              alt="Parent app usual hours"
              width={900}
              height={1584}
              className="h-[480px] w-auto rounded-[22px] border border-white/[.15] shadow-[0_18px_44px_rgba(0,0,0,.35)] max-[900px]:h-[300px] max-[560px]:h-[480px]"
            />
            <Image
              src="/images/teacher-schedule-mobile-clean.png"
              alt="Teacher's weekly schedule on a phone"
              width={729}
              height={1362}
              className="h-[480px] w-auto rounded-[22px] border border-white/[.15] shadow-[0_18px_44px_rgba(0,0,0,.35)] max-[900px]:h-[300px] max-[560px]:h-[480px]"
            />
          </FadeIn>
        </div>
      </section>
      <StepSection
        id="teachers"
        tone="lightblue"
        num={2}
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
      {/* Families: no HH parent-app day-update capture exists in the repo, so
          per spec the text spans the section — no substitutes. */}
      <section id="families" className="bg-white">
        <div className="max-w-[1440px] mx-auto px-[72px] py-11 max-[900px]:px-6">
          <FadeIn className="max-w-[720px]">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex items-center justify-center w-[26px] h-[26px] rounded-full font-heading font-bold text-sm bg-primary text-white">
                3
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
