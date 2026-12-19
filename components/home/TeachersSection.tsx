import Image from "next/image";
import FadeIn from "./FadeIn";

export default function TeachersSection() {
  return (
    <section id="teachers" className="bg-page-bg">
      <div className="max-w-[1440px] mx-auto px-[72px] py-16 grid grid-cols-[1.1fr_.9fr] gap-12 items-center max-[900px]:grid-cols-1 max-[900px]:px-6 max-[900px]:py-12">
        <FadeIn className="max-[900px]:order-2">
          <Image
            src="/images/observations-review-drafts-nosidebar.png"
            alt="Teacher reviewing drafted observations"
            width={1502}
            height={971}
            className="w-full h-auto rounded-2xl border border-[#e4eef6] shadow-[0_18px_44px_rgba(13,27,42,.12)]"
          />
        </FadeIn>
        <FadeIn delay={120} className="max-[900px]:order-1">
          <div className="font-bold text-sm tracking-[.14em] text-primary mb-3">
            FOR TEACHERS
          </div>
          <h2 className="font-heading font-bold text-[38px] leading-[1.15] tracking-[-.02em] mb-4 max-[900px]:text-3xl">
            Observations are drafted, and the teacher decides.
          </h2>
          <p className="text-lg leading-[1.55] text-[#2c3d50]">
            A photo or a quick voice note becomes a draft observation. The
            teacher reviews it, edits it, and approves it before it is saved or
            shared. Drafts are mapped to state standards.
          </p>
          <ul className="mt-[18px] list-none p-0">
            {[
              "The teacher reviews and approves every draft",
              "Approved observations can be shared with families",
              "Families receive updates about each child's day",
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
      </div>
    </section>
  );
}
