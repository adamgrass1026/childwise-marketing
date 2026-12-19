import FadeIn from "./FadeIn";

const steps = [
  {
    num: 1,
    title: "Attendance comes in",
    body: "Parents submit their children's attendance times, or ChildWise predicts them. No manual attendance entry for admins.",
  },
  {
    num: 2,
    title: "The schedule is built",
    body: "From those times, ChildWise builds next week's staff schedule, within ratio, qualification, and overtime rules.",
  },
  {
    num: 3,
    title: "Teachers review observations",
    body: "Observations are drafted for the teacher to review and approve, mapped to state standards.",
  },
  {
    num: 4,
    title: "Families get the update",
    body: "Once a teacher approves an observation, families receive an update about their child's day.",
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="max-w-[1440px] mx-auto px-[72px] max-[900px]:px-6">
      <div className="mt-7 mb-5 bg-white border border-[#e4eef6] rounded-3xl pt-9 px-9 pb-8 max-[560px]:px-5">
        <h2 className="font-heading font-bold text-[28px] mb-2">
          How the work moves through ChildWise
        </h2>
        <p className="text-[#3d4f63] text-[17px] mb-[26px]">
          Each step hands off to the next, inside one system.
        </p>
        <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {steps.map((s, i) => (
            <FadeIn
              key={s.num}
              delay={i * 90}
              className="bg-page-bg rounded-[18px] pt-[22px] px-5 pb-6"
            >
              <div className="w-[34px] h-[34px] rounded-full bg-primary text-white font-heading font-bold flex items-center justify-center mb-3.5">
                {s.num}
              </div>
              <h3 className="font-heading font-bold text-xl leading-[1.25] mb-2">
                {s.title}
              </h3>
              <p className="text-base leading-[1.45] text-[#2c3d50]">{s.body}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
