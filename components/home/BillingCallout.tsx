import Image from "next/image";
import FadeIn from "./FadeIn";

export default function BillingCallout() {
  return (
    <section className="bg-white border-t border-[#e4eef6]">
      <div className="max-w-[1440px] mx-auto px-[72px] py-10 grid grid-cols-2 gap-9 items-center max-[900px]:grid-cols-1 max-[900px]:px-6">
        <FadeIn className="max-w-[560px] max-[900px]:order-1">
          <div className="font-bold text-sm tracking-[.14em] text-primary mb-3">
            BILLING, HANDLED
          </div>
          <h2 className="font-heading font-bold text-[32px] leading-[1.2] tracking-[-.02em] mb-2">
            Tuition bills itself. Every family&apos;s balance is always
            current.
          </h2>
          <p className="text-[#2c3d50] text-lg leading-[1.55]">
            Invoices go out automatically on the schedule you set. Families
            pay in the app, or turn on autopay and never think about it.
            Every family has a full ledger — charges, credits, and a live
            balance — that you can open or download any time, in the same
            system that already knows who attended.
          </p>
        </FadeIn>
        <FadeIn delay={120} className="max-[900px]:order-2">
          <Image
            src="/images/billing-ledger-nosidebar.png"
            alt="A family's account ledger with charges, payments, a credit on account, and a live balance"
            width={1542}
            height={971}
            className="w-full h-auto rounded-2xl border border-[#e4eef6] shadow-[0_18px_44px_rgba(13,27,42,.12)]"
          />
        </FadeIn>
      </div>
    </section>
  );
}
