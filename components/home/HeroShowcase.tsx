"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const VIEWS = [
  {
    key: "schedule",
    label: "Staff schedule",
    src: "/images/schedule-room-week-nosidebar.png",
    alt: "ChildWise room week with children's attendance times and staff shifts",
    contain: false,
  },
  {
    key: "observations",
    label: "Observations",
    src: "/images/observations-review-drafts-nosidebar.png",
    alt: "Teacher reviewing drafted observations",
    contain: false,
  },
  {
    key: "enrollment",
    label: "Enrollment forecasting",
    src: "/images/enrollment-forecast-nosidebar.png",
    alt: "Enrollment forecast with projected openings for every room",
    contain: false,
  },
];

const DWELL_MS = 5000;

export default function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  // bumps on manual tab clicks so the dwell timer and progress line restart
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      VIEWS.slice(1).forEach((v) => {
        const img = new window.Image();
        img.src = v.src;
      });
    }
  }, []);

  useEffect(() => {
    if (reduced || paused) return;
    const t = setTimeout(
      () => setActive((a) => (a + 1) % VIEWS.length),
      DWELL_MS,
    );
    return () => clearTimeout(t);
  }, [active, paused, reduced, cycle]);

  const pick = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  const frameRef = useRef<HTMLDivElement>(null);

  return (
    <div>
      <div
        ref={frameRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => {
          if (!frameRef.current?.contains(e.relatedTarget as Node))
            setPaused(false);
        }}
        className="relative aspect-[1502/971] w-full rounded-[18px] border border-white/[.12] shadow-[0_24px_60px_rgba(0,0,0,.45)] overflow-hidden bg-white min-[1280px]:w-[calc(100%+72px)] min-[1280px]:max-w-none"
      >
        {VIEWS.map((v, i) => (
          <Image
            key={v.key}
            src={v.src}
            alt={v.alt}
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            priority={i === 0}
            loading={i === 0 ? undefined : "lazy"}
            className={`${
              v.contain
                ? "object-contain bg-page-bg py-3"
                : "object-cover object-left-top"
            } ${reduced ? "" : "transition-opacity duration-[600ms]"} ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="mt-4 flex gap-6 flex-wrap max-[900px]:justify-center min-[1280px]:w-[calc(100%+72px)] min-[1280px]:max-w-none">
        {VIEWS.map((v, i) => (
          <button
            key={v.key}
            type="button"
            aria-pressed={i === active}
            onClick={() => pick(i)}
            className={`relative pb-1.5 font-heading font-semibold text-sm bg-transparent border-0 cursor-pointer border-b-2 ${
              i === active
                ? "text-teal border-teal"
                : "text-[#9fb3c6] border-transparent"
            }`}
          >
            {v.label}
            {i === active && !reduced && (
              <span
                key={`${active}-${cycle}`}
                className="absolute left-0 -bottom-0.5 h-0.5 bg-teal showcase-progress"
                style={{ animationPlayState: paused ? "paused" : "running" }}
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
