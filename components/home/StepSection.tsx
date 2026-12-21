import type { ReactNode } from "react";
import FadeIn from "./FadeIn";

type Tone = "white" | "navy" | "ocean" | "lightblue";

const toneBg: Record<Tone, string> = {
  white: "bg-white",
  navy: "bg-ink",
  ocean: "bg-primary",
  lightblue: "bg-page-bg",
};

export default function StepSection({
  id,
  anchorId,
  tone,
  num,
  label,
  heading,
  body,
  bullets,
  image,
  imageSide,
}: {
  id: string;
  anchorId?: string;
  tone: Tone;
  num: number;
  label: string;
  heading: string;
  body: string;
  bullets?: string[];
  image: ReactNode;
  imageSide: "left" | "right";
}) {
  const navy = tone === "navy";
  const ocean = tone === "ocean";
  const dark = navy || ocean;
  const text = (
    <FadeIn
      delay={imageSide === "left" ? 120 : 0}
      className="max-[900px]:order-1"
    >
      <div className="flex items-center gap-2.5 mb-4">
        <span
          className={`flex items-center justify-center w-[26px] h-[26px] rounded-full font-heading font-bold text-sm ${
            navy
              ? "bg-teal text-ink"
              : ocean
                ? "bg-white text-primary"
                : "bg-primary text-white"
          }`}
        >
          {num}
        </span>
        <span
          className={`font-heading font-bold text-[13px] tracking-[.14em] uppercase ${
            navy ? "text-teal" : ocean ? "text-white" : "text-primary"
          }`}
        >
          {label}
        </span>
      </div>
      <h2
        className={`font-heading font-bold text-[38px] leading-[1.15] tracking-[-.02em] mb-4 max-[900px]:text-3xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {heading}
      </h2>
      <p
        className={`text-lg leading-[1.55] ${
          navy ? "text-[#d5e4ef]" : ocean ? "text-white" : "text-[#2c3d50]"
        }`}
      >
        {body}
      </p>
      {bullets && (
        <ul className="mt-[18px] list-none p-0">
          {bullets.map((b) => (
            <li
              key={b}
              className={`relative text-[17px] leading-[1.45] py-2 pl-7 before:content-[''] before:absolute before:left-0 before:top-3.5 before:w-3 before:h-3 before:rounded-full ${
                navy
                  ? "text-[#d5e4ef] before:bg-teal"
                  : ocean
                    ? "text-white before:bg-white"
                    : "text-[#243447] before:bg-success"
              }`}
            >
              {b}
            </li>
          ))}
        </ul>
      )}
    </FadeIn>
  );
  const img = (
    <FadeIn
      delay={imageSide === "left" ? 0 : 120}
      className="flex justify-center max-[900px]:order-2"
    >
      {image}
    </FadeIn>
  );
  return (
    <section id={id} className={toneBg[tone]}>
      {anchorId ? <span id={anchorId} aria-hidden="true" /> : null}
      <div className="max-w-[1440px] mx-auto px-[72px] py-11 grid grid-cols-2 gap-9 items-center max-[900px]:grid-cols-1 max-[900px]:px-6">
        {imageSide === "left" ? (
          <>
            {img}
            {text}
          </>
        ) : (
          <>
            {text}
            {img}
          </>
        )}
      </div>
    </section>
  );
}
