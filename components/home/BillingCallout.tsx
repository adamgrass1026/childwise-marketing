import { ReceiptText } from "lucide-react";
import FadeIn from "./FadeIn";

export default function BillingCallout() {
  return (
    <section className="bg-white border-t border-[#e4eef6]">
      <div className="max-w-[1440px] mx-auto px-[72px] py-10 grid grid-cols-[1fr_auto] gap-12 items-center max-[900px]:grid-cols-1 max-[900px]:px-6">
        <FadeIn className="max-w-[560px]">
          <div className="font-bold text-sm tracking-[.14em] text-primary mb-3">
            BILLING, HANDLED
          </div>
          <h2 className="font-heading font-bold text-[32px] leading-[1.2] tracking-[-.02em] mb-2">
            Tuition bills itself. Families pay in the app.
          </h2>
          <p className="text-[#2c3d50] text-lg leading-[1.55]">
            Invoices go out on the schedule you set, autopay collects them,
            and every family&apos;s balance stays current — in the same system
            that already knows who attended. Nothing to export, nothing to
            chase.
          </p>
        </FadeIn>
        <FadeIn delay={120} className="justify-self-center">
          <span className="flex items-center justify-center w-24 h-24 rounded-2xl bg-mist">
            <ReceiptText size={48} strokeWidth={1.75} color="#1B6CA8" />
          </span>
        </FadeIn>
      </div>
    </section>
  );
}
