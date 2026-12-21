import HeroShowcase from "./HeroShowcase";
import FadeIn from "./FadeIn";

export default function HomeHero() {
  return (
    <section
      className="bg-ink"
      style={{
        backgroundImage:
          "radial-gradient(1200px 640px at 72% 20%, rgba(10,191,188,.18) 0%, rgba(10,191,188,0) 70%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-[72px] pt-[78px] pb-10 grid grid-cols-[1fr_1.05fr] gap-12 items-center max-[900px]:grid-cols-1 max-[900px]:px-6 max-[900px]:pt-12">
      <FadeIn immediate>
        <div className="font-bold text-[15px] tracking-[.16em] text-teal mb-[18px]">
          OUR COMPLETE CHILDCARE MANAGEMENT SYSTEM (CMS)
        </div>
        <h1 className="font-heading font-bold text-[52px] leading-[1.12] tracking-[-.03em] max-[900px]:text-4xl">
          <span className="block text-white min-[901px]:whitespace-nowrap">
            It&apos;s more than software.
          </span>
          <span className="block text-teal min-[901px]:whitespace-nowrap">
            Meet your assistant director.
          </span>
        </h1>
        <p className="font-heading font-semibold text-[22px] leading-[1.35] text-[#d5e4ef] mt-[18px] max-w-[640px] max-[900px]:text-xl">
          Every director needs an assistant director. Every teacher deserves
          an assistant teacher in the classroom.
        </p>
        <p className="mt-[22px] text-[21px] leading-[1.5] text-[#c9d6e2] max-w-[620px] max-[900px]:text-lg">
          Attendance comes from parents&apos; submitted hours or from
          ChildWise&apos;s predictive model. Either way, the staff schedule
          builds itself, observations are drafted for teachers, and families
          get their child&apos;s day. Built by childcare operators.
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
            className="no-underline font-heading font-semibold text-base text-white hover:underline hover:decoration-teal hover:decoration-2 underline-offset-4"
          >
            Try a self-guided demo
          </a>
        </div>
      </FadeIn>
      <FadeIn immediate delay={120}>
        <HeroShowcase />
      </FadeIn>
      </div>
    </section>
  );
}
