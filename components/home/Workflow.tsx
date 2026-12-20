import FadeIn from "./FadeIn";

const steps = [
  {
    num: 1,
    title: "Attendance comes in",
    body: "Parents submit attendance times, or ChildWise predicts them.",
  },
  {
    num: 2,
    title: "The schedule is built",
    body: "ChildWise builds next week's staff schedule within ratio, qualification, and overtime rules.",
  },
  {
    num: 3,
    title: "Teachers review observations",
    body: "Observations are drafted for the teacher to review and approve.",
  },
  {
    num: 4,
    title: "Families get the update",
    body: "Families receive an update about their child's day.",
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="bg-ink">
      <div className="max-w-[1440px] mx-auto px-[72px] py-11 max-[900px]:px-6">
        <h2 className="font-heading font-bold text-[28px] mb-2 text-white">
          How the work moves through ChildWise
        </h2>
        <p className="text-[#d5e4ef] text-[17px] mb-[26px]">
          Each step hands off to the next, inside one system.
        </p>
        <div className="grid grid-cols-4 gap-3.5 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {steps.map((s, i) => (
            <FadeIn
              key={s.num}
              delay={i * 90}
              className="bg-white text-ink rounded-2xl pt-[18px] px-[18px] pb-5"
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
