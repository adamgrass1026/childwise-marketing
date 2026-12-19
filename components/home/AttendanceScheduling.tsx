import Image from "next/image";
import FadeIn from "./FadeIn";

export default function AttendanceScheduling() {
  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-[72px] py-16 grid grid-cols-[.9fr_1.1fr] gap-12 items-center max-[900px]:grid-cols-1 max-[900px]:px-6 max-[900px]:py-12">
      <FadeIn>
        <div className="font-bold text-sm tracking-[.14em] text-primary mb-3">
          ATTENDANCE AND SCHEDULING
        </div>
        <h2 className="font-heading font-bold text-[38px] leading-[1.15] tracking-[-.02em] mb-4 max-[900px]:text-3xl">
          The week&apos;s attendance feeds next week&apos;s staff schedule.
        </h2>
        <p className="text-lg leading-[1.55] text-[#2c3d50]">
          Parents set usual hours, or change them week by week, in the parent
          app or a browser link. ChildWise uses those times to build the staff
          schedule for the week ahead. Directors review and confirm it.
        </p>
        <ul className="mt-[18px] list-none p-0">
          {[
            "No manual attendance entry for admins",
            "Teachers see their rooms and their own week on their phone",
            "The room schedule and center-wide staff hours can be printed",
          ].map((b) => (
            <li
              key={b}
              className="relative text-[17px] leading-[1.45] text-[#243447] py-2 pl-7 before:content-[''] before:absolute before:left-0 before:top-3.5 before:w-3 before:h-3 before:rounded-full before:bg-success"
            >
              {b}
            </li>
          ))}
        </ul>
      </FadeIn>
      <FadeIn
        delay={120}
        className="flex gap-[18px] justify-center items-end max-[900px]:flex-col max-[900px]:items-center"
      >
        <Image
          src="/images/parent-usual-hours.png"
          alt="Parent app usual hours"
          width={900}
          height={1584}
          className="h-[460px] w-auto rounded-[22px] border border-[#e4eef6] shadow-[0_18px_44px_rgba(13,27,42,.14)]"
        />
        <Image
          src="/images/teacher-schedule-mobile.png"
          alt="Teacher schedule on a phone"
          width={729}
          height={1584}
          className="h-[460px] w-auto rounded-[22px] border border-[#e4eef6] shadow-[0_18px_44px_rgba(13,27,42,.14)]"
        />
      </FadeIn>
      </div>
    </section>
  );
}
