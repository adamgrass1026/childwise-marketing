import Image from "next/image";
import StepSection from "./StepSection";

export default function StepSections() {
  return (
    <>
      <StepSection
        id="attendance"
        tone="white"
        num={1}
        label="Attendance comes in"
        heading="Parents tell you when their child will be there."
        body="Usual hours are set once in the parent app or a browser link, and changed week by week when life changes. Nobody at the front desk types it in."
        bullets={[
          "Parents set and update hours themselves",
          "ChildWise predicts attendance for families who don't",
          "Those hours are the input to everything that follows",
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
        tone="navy"
        num={2}
        label="The schedule builds itself"
        heading="ChildWise builds a ratio-compliant staff schedule. Automatically."
        body="From the hours parents submitted, ChildWise writes next week's staff schedule for every room, inside your state's ratios, each teacher's qualifications, and overtime limits. The director reviews it and publishes it. That's the whole job."
        bullets={[
          "Honors approved time off before it schedules anyone",
          "Flags the one shift it can't cover, and says why",
          "Teachers see their own week on their phone; the room schedule prints",
        ]}
        imageSide="left"
        image={
          <Image
            src="/images/schedule-room-week-nosidebar.png"
            alt="ChildWise room week with children's attendance times and staff shifts"
            width={1502}
            height={971}
            className="w-full h-auto rounded-2xl shadow-[0_18px_44px_rgba(0,0,0,.35)]"
          />
        }
      />
      <StepSection
        id="teachers"
        tone="lightblue"
        num={3}
        label="Teachers approve observations"
        heading="Observations are drafted for the teacher. The teacher decides."
        body="A photo or a quick voice note becomes a draft observation, mapped to your state's learning standards. The teacher reviews, edits, and approves it before anything is saved or shared."
        bullets={[
          "Nothing reaches a family without a teacher's approval",
          "Approved observations build each child's portfolio",
        ]}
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
      <StepSection
        id="families"
        tone="white"
        num={4}
        label="Families get the update"
        heading="Families see their own child's day, not a group blast."
        body="Once a teacher approves an observation, the family receives it, along with photos and the daily report, in the app or a browser link. Messages and emergency alerts travel the same way."
        imageSide="left"
        image={
          <div
            className="flex items-center justify-center h-[520px] w-[293px] rounded-[22px] border-2 border-dashed border-[#9fb8cc] bg-page-bg"
            aria-hidden="true"
          >
            <span className="text-[#3d4f63] text-sm text-center px-6">
              Parent app: child&apos;s day update
            </span>
          </div>
        }
      />
    </>
  );
}
