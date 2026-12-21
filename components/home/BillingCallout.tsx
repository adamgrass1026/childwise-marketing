import Image from "next/image";
import FadeIn from "./FadeIn";

export default function BillingCallout() {
  return (
    <section id="billing" className="bg-primary">
      <div className="max-w-[1440px] mx-auto px-[72px] py-11 grid grid-cols-2 gap-9 items-center max-[900px]:grid-cols-1 max-[900px]:px-6">
        <FadeIn className="max-w-[560px] max-[900px]:order-1">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="flex items-center justify-center w-[26px] h-[26px] rounded-full font-heading font-bold text-sm bg-white text-primary">
              3
            </span>
            <span className="font-heading font-bold text-[13px] tracking-[.14em] uppercase text-white">
              Billing, handled
            </span>
          </div>
          <h2 className="font-heading font-bold text-[38px] leading-[1.15] tracking-[-.02em] mb-4 text-white max-[900px]:text-3xl">
            Tuition bills itself. Every family&apos;s balance is always
            current.
          </h2>
          <p className="text-white text-lg leading-[1.55]">
            Invoices go out automatically on the schedule you set. Families
            pay in the app, or turn on autopay and never think about it.
            Every family has a full ledger — charges, credits, and a live
            balance — that you can open or download any time, in the same
            system that already knows who attended.
          </p>
        </FadeIn>
        <FadeIn delay={120} className="max-[900px]:order-2">
          <div className="bg-white p-2.5 rounded-[18px] shadow-[0_24px_60px_rgba(13,27,42,.25)]">
            <Image
              src="/images/billing-ledger-nosidebar.png"
              alt="A family's account ledger with charges, payments, a credit on account, and a live balance"
              width={1542}
              height={971}
              className="w-full h-auto rounded-[10px]"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
