import Link from "next/link";
import Image from "next/image";

export default function HomeFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-[1440px] mx-auto px-[72px] pt-12 pb-8 max-[900px]:px-6">
        <div className="flex items-start justify-between flex-wrap gap-8 pb-8">
          <div>
            <Link href="/" className="inline-flex no-underline mb-3">
              <Image
                src="/images/logo-wordmark-white.png"
                alt="ChildWise"
                width={1983}
                height={793}
                className="h-7 w-auto"
              />
            </Link>
            <p className="text-sm text-white/50 max-w-[360px]">
              Our complete childcare management system (CMS).
            </p>
          </div>
          <div className="flex gap-10 flex-wrap text-sm">
            <a
              href="https://app.childwisesoftware.com/login"
              className="text-white/60 no-underline hover:text-white"
            >
              Sign in
            </a>
            <a
              href="https://childwiselearning.com"
              className="text-white/60 no-underline hover:text-white"
            >
              ChildWise Learning
            </a>
          </div>
        </div>

        <div className="border-t border-white/[.07] pt-[26px] flex items-center justify-between flex-wrap gap-3.5">
          <div className="text-xs text-white/30">
            © 2026 ChildWise Software. All rights reserved.
          </div>
          <div className="flex gap-5">
            <Link
              href="/privacy"
              className="text-xs text-white/30 no-underline hover:text-white/60"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-white/30 no-underline hover:text-white/60"
            >
              Terms
            </Link>
            <Link
              href="/payment-fees"
              className="text-xs text-white/30 no-underline hover:text-white/60"
            >
              Payment Fees
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
