"use client";

import { useEffect } from "react";

// The guided demo (public/guided-demo.html) posts
// { type: "childwise-demo-cta", url: ... } when its "Book a live demo"
// button is pressed. Same-origin only; we scroll to the booking section
// rather than opening Calendly in a new tab.
export default function GuidedDemoFrame() {
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if ((e.data as { type?: string } | null)?.type === "childwise-demo-cta") {
        document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      src="/guided-demo.html"
      title="ChildWise guided demo"
      loading="lazy"
      // FIXED height by design: the demo scrolls inside the frame and its
      // pop-up dialogs rely on a stable frame — never auto-resize to content.
      className="w-full h-[85vh] sm:h-[min(900px,90vh)] rounded-[18px] border border-white/15 bg-white"
    />
  );
}
