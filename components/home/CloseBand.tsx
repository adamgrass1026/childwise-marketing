import FadeIn from "./FadeIn";

export default function CloseBand() {
  return (
    <section className="bg-primary text-white">
      <FadeIn className="max-w-[1440px] mx-auto px-[72px] py-12 text-center max-[900px]:px-6">
        <h2 className="font-heading font-bold text-[40px] mb-3.5 max-[900px]:text-3xl">
          See the workflow in your own center.
        </h2>
        <p className="text-lg text-white mb-[26px]">
          Book a 15-minute demo with our team.
        </p>
        <a
          href="/demo#book"
          className="no-underline inline-block bg-teal text-ink font-heading font-bold text-base px-[22px] py-3.5 rounded-full"
        >
          Book a 15-minute demo
        </a>
      </FadeIn>
    </section>
  );
}
