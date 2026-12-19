import FadeIn from "./FadeIn";

const items = [
  {
    title: "Billing and invoicing",
    body: "Automated tuition, subsidy management, and invoicing.",
  },
  {
    title: "AI staff assistant",
    body: "Staff can ask a question and get an answer in the same system.",
  },
  {
    title: "Predictive enrollment",
    body: "Forecasts when spots will open, and matches waitlisted families to those openings.",
  },
  {
    title: "Staff scheduling",
    body: "Builds next week's staff schedule from attendance, within ratio, qualification, and overtime rules.",
  },
  {
    title: "Attendance",
    body: "Parents submit attendance times, or ChildWise predicts them. No manual attendance entry for admins.",
  },
  {
    title: "AI observations",
    body: "Drafted for the teacher to review and approve, mapped to state standards.",
  },
  {
    title: "Enrollment intake",
    body: "When a waitlisted family accepts a spot, intake forms, the document checklist, and the start-date timeline go out together.",
  },
  {
    title: "Child and family records",
    body: "Profiles, medical records, authorized pickups, and family communication.",
  },
  {
    title: "Parent messaging",
    body: "Messages, daily reports, photos, and emergency alerts, in the app or a browser link.",
  },
  {
    title: "Incident reporting",
    body: "Digital incident reports with photos and parent notifications.",
  },
  {
    title: "Ratio monitoring",
    body: "Watches classroom ratios through the day and flags rooms that are short.",
  },
  {
    title: "Reports and analytics",
    body: "Director dashboards, attendance reports, and financial summaries.",
  },
];

export default function IncludedGrid() {
  return (
    <section id="included" className="bg-mist">
      <div className="max-w-[1440px] mx-auto px-[72px] pt-10 pb-12 max-[900px]:px-6">
      <FadeIn className="mb-[22px]">
        <div className="font-bold text-sm tracking-[.14em] text-primary mb-3">
          COMPLETE CHILDCARE MANAGEMENT SYSTEM (CMS)
        </div>
        <h2 className="font-heading font-bold text-[32px] leading-[1.2] tracking-[-.02em] mb-2">
          One system for the whole center.
        </h2>
        <p className="text-[#3d4f63] text-lg leading-[1.45] max-w-[980px]">
          The daily workflow sits inside a complete childcare management
          system, with billing, the AI staff assistant, predictive enrollment,
          and the rest of the center&apos;s records in the same place.
        </p>
      </FadeIn>
      <div className="grid grid-cols-4 gap-3.5 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
        {items.map((it, i) => (
          <FadeIn
            key={it.title}
            delay={i * 40}
            className="bg-white border border-[#e4eef6] rounded-2xl pt-5 px-[18px] pb-[18px]"
          >
            <h3 className="font-heading font-bold text-lg leading-[1.25] mb-1.5">
              {it.title}
            </h3>
            <p className="text-[15px] leading-[1.4] text-[#2c3d50]">{it.body}</p>
          </FadeIn>
        ))}
      </div>
      </div>
    </section>
  );
}
