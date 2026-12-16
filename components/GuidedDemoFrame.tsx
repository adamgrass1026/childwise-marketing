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
  // this page and yank it around on in-demo clicks (Safari keeps animating
  // even if we restore the position afterward). The demo file is served
  // byte-for-byte, so instead we replace both calls inside the frame with
  // versions that only ever scroll the frame's own content — never the page.
  const containScrolling = () => {
    const win = ref.current?.contentWindow as
      | (Window & { Element: typeof Element; HTMLElement: typeof HTMLElement })
      | null;
    if (!win) return;

    win.Element.prototype.scrollIntoView = function (arg?: boolean | ScrollIntoViewOptions) {
      const opts = typeof arg === "object" && arg ? arg : {};
      const behavior = (opts.behavior as ScrollBehavior) ?? "auto";
      const block = opts.block ?? "start";
      const er = (this as Element).getBoundingClientRect();

      // nearest scrollable ancestor inside the demo document
      let p = (this as Element).parentElement;
      while (p && !(p.scrollHeight > p.clientHeight + 2 && ["auto", "scroll"].includes(win.getComputedStyle(p).overflowY))) {
        p = p.parentElement;
      }
      if (p) {
        const pr = p.getBoundingClientRect();
        if (block === "nearest" && er.top >= pr.top && er.bottom <= pr.bottom) return;
        let top = p.scrollTop + (er.top - pr.top);
        if (block === "center") top -= (p.clientHeight - er.height) / 2;
        else if (block === "nearest" && er.top >= pr.top) top = p.scrollTop + (er.bottom - pr.bottom);
        p.scrollTo({ top, behavior });
        return;
      }
      // otherwise scroll the iframe's own window — never the parent page
      if (block === "nearest" && er.top >= 0 && er.bottom <= win.innerHeight) return;
      let top = win.scrollY + er.top;
      if (block === "center") top -= (win.innerHeight - er.height) / 2;
      else if (block === "nearest" && er.top >= 0) top = win.scrollY + er.bottom - win.innerHeight;
      win.scrollTo({ top, behavior });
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
