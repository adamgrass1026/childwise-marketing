const cards = [
  {
    title: "Enrollment stays in the same system",
    body: "When a waitlisted family accepts a spot, ChildWise sends the intake form, document checklist, and start-date timeline, and tracks which forms are still missing.",
  },
  {
    title: "Child and family records",
    body: "Profiles, authorized pickups, and family communication sit with the attendance, schedule, and observation records.",
  },
  {
    title: "Parent messaging",
    body: "Families use the app or a browser link for messages, daily reports, and photos, alongside the updates that follow a teacher's approved observation.",
  },
];

export default function FamilyCards() {
  return (
    <section id="families" className="max-w-[1440px] mx-auto px-[72px] pt-5 pb-[70px] grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-1 max-[900px]:px-6">
      {cards.map((c) => (
        <div
          key={c.title}
          className="bg-white border border-[#e4eef6] rounded-[18px] pt-[26px] px-6 pb-[26px]"
        >
          <h3 className="font-heading font-bold text-xl mb-2">{c.title}</h3>
          <p className="text-base leading-[1.5] text-[#2c3d50]">{c.body}</p>
        </div>
      ))}
    </section>
  );
}
