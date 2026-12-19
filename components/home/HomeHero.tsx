import Image from "next/image";

export default function HomeHero() {
  return (
    <section
      className="max-w-[1440px] mx-auto px-[72px] pt-[78px] pb-10 grid grid-cols-[1fr_1.05fr] gap-12 items-center max-[900px]:grid-cols-1 max-[900px]:px-6 max-[900px]:pt-12"
      style={{
        background:
          "radial-gradient(900px 520px at 78% 30%, #F0F7FC 0%, rgba(240,247,252,0) 70%)",
      }}
    >
      <div>
        <div className="font-bold text-[15px] tracking-[.16em] text-primary mb-[18px]">
          OUR COMPLETE CHILDCARE MANAGEMENT SYSTEM (CMS)
        </div>
        <h1 className="font-heading font-bold text-[52px] leading-[1.12] tracking-[-.03em] max-[900px]:text-4xl">
          <span className="block text-ink min-[901px]:whitespace-nowrap">
            It&apos;s more than software.
          </span>
          <span className="block text-primary min-[901px]:whitespace-nowrap">
            Meet your assistant director.
          </span>
        </h1>
        <p className="font-heading font-semibold text-2xl leading-[1.35] text-primary mt-[18px] max-[900px]:text-xl">
          The center&apos;s day, in one connected workflow.
        </p>
        <p className="mt-[22px] text-[21px] leading-[1.5] text-[#243447] max-w-[620px] max-[900px]:text-lg">
          Attendance, next week&apos;s staff schedule, teacher observations, and
          family updates move through the same system. Built by a center owner,
          and used in his own centers.
        </p>
        <div className="mt-[30px] flex gap-4 items-center flex-wrap">
          <a
            href="/demo#book"
            className="no-underline inline-block bg-teal text-ink font-heading font-bold text-base px-[22px] py-3.5 rounded-full"
          >
            Book a 15-minute demo
          </a>
          <a
            href="/demo"
            className="no-underline font-heading font-semibold text-base text-primary"
          >
            See the workflow
          </a>
        </div>
      </div>
      <Image
        src="/images/schedule-room-week-nosidebar.png"
        alt="ChildWise room week with children's attendance times and staff shifts"
        width={1502}
        height={971}
        priority
        className="w-full h-auto rounded-[18px] border border-[#e4eef6] shadow-[0_24px_60px_rgba(13,27,42,.14)] min-[1280px]:w-[calc(100%+72px)] min-[1280px]:max-w-none"
      />
    </section>
  );
}
