"use client";

import { useEffect, useRef } from "react";

// The guided demo (public/guided-demo.html) posts
// { type: "childwise-demo-cta", url: ... } when its "Book a live demo"
// button is pressed. Same-origin only; we scroll to the booking section
// rather than opening Calendly in a new tab.
export default function GuidedDemoFrame() {
  const ref = useRef<HTMLIFrameElement>(null);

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

  // Same-origin scrollIntoView/focus calls inside the iframe propagate to
  // this page and yank it around on every in-demo click. The demo file is
  // served byte-for-byte, so instead we scope those calls to the frame at
  // runtime: focus gets preventScroll, and scrollIntoView keeps the demo's
  // own internal scrolling but pins this page's scroll position.
  const containScrolling = () => {
    const win = ref.current?.contentWindow as
      | (Window & { Element: typeof Element; HTMLElement: typeof HTMLElement })
      | null;
    if (!win) return;
    const origScroll = win.Element.prototype.scrollIntoView;
    win.Element.prototype.scrollIntoView = function (opts?: boolean | ScrollIntoViewOptions) {
      const x = window.scrollX;
      const y = window.scrollY;
      origScroll.call(this, opts as ScrollIntoViewOptions);
      window.scrollTo(x, y); // cancel any parent-page scroll the call started
    };
    const origFocus = win.HTMLElement.prototype.focus;
    win.HTMLElement.prototype.focus = function (o?: FocusOptions) {
      origFocus.call(this, { preventScroll: true, ...o });
    };
  };

  return (
    <iframe
      ref={ref}
      src="/guided-demo.html"
      title="ChildWise guided demo"
      loading="lazy"
      onLoad={containScrolling}
      // FIXED height by design: the demo scrolls inside the frame and its
      // pop-up dialogs rely on a stable frame — never auto-resize to content.
      className="w-full h-[85vh] sm:h-[min(900px,90vh)] rounded-[18px] border border-white/15 bg-white"
    />
  );
}
