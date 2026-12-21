import FadeIn from "./FadeIn";

/* Families: no HH parent-app day-update capture exists in the repo, so per
   spec the text spans the section — no substitutes. */
export default function FamiliesSection() {
  return (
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
  );
}
