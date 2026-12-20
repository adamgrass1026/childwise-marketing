import Link from "next/link";
import Image from "next/image";

export default function HomeNav() {
  return (
    <nav className="bg-white border-b border-[#e6eef5]">
      <div className="max-w-[1440px] mx-auto px-[72px] py-3 flex items-center justify-between max-[900px]:px-6">
        <Link href="/" className="no-underline shrink-0">
          <Image
            src="/images/logo-wordmark.png"
            alt="ChildWise"
            width={1983}
            height={793}
            priority
            className="h-[84px] w-auto max-[900px]:h-14"
          />
        </Link>

        <div className="flex items-center gap-8 text-base text-ink max-[560px]:gap-4">
          <a href="#workflow" className="no-underline text-inherit hidden min-[901px]:inline">
            The workflow
          </a>
          <a href="#included" className="no-underline text-inherit hidden min-[901px]:inline">
            What&apos;s included
          </a>
          <a href="#teachers" className="no-underline text-inherit hidden min-[901px]:inline">
            Teachers
          </a>
          <a href="#teachers" className="no-underline text-inherit hidden min-[901px]:inline">
            Families
          </a>
          <a
            href="https://app.childwisesoftware.com/login"
            className="no-underline font-heading font-semibold text-base text-primary whitespace-nowrap max-[560px]:text-sm"
          >
            Sign in
          </a>
          <a
            href="/demo#book"
            className="no-underline inline-block bg-teal text-ink font-heading font-bold text-base px-[22px] py-3.5 rounded-full max-[560px]:text-sm max-[560px]:px-4 max-[560px]:py-2.5"
          >
            Book a 15-minute demo
          </a>
        </div>
      </div>
    </nav>
  );
}
