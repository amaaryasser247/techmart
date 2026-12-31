import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[calc(100vh-200px)] max-w-4xl items-center justify-center px-5 py-16 sm:py-24"
    >
      <div className="animate-fade-up relative w-full overflow-hidden rounded-[28px] border border-[#e2e5dc] bg-white px-6 py-16 text-center shadow-[0_20px_50px_-30px_rgba(29,44,38,0.18)] dark:border-[#2a3a32] dark:bg-[#192420] sm:px-12 sm:py-20">
        {/* Decorative rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full border border-[#e2e5dc] dark:border-[#2a3a32]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 size-80 rounded-full border border-[#e2e5dc] dark:border-[#2a3a32]"
        />

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-[#1d2c26] text-[#d0ed98] shadow-sm dark:bg-[#d0ed98] dark:text-[#14201b]">
            <Compass className="size-8" strokeWidth={1.6} />
          </div>

          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#5c754b] dark:text-[#a8d46f]">
            Error 404
          </p>

          <h1 className="text-4xl font-semibold tracking-[-0.05em] text-[#192321] dark:text-[#eef2ea] sm:text-5xl">
            Page not found<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
            The page you&apos;re looking for might have been moved, renamed, or
            doesn&apos;t exist. Let&apos;s get you back on track.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-[#d9dfd3] bg-[#fafaf8] px-6 text-sm font-semibold text-[#192321] transition-colors hover:border-[#b9c6ad] hover:bg-[#edf2e5] dark:border-[#2a3a32] dark:bg-[#22302a] dark:text-[#eef2ea] dark:hover:bg-[#2a3a32]"
            >
              <ArrowLeft className="size-4" />
              Back home
            </Link>
            <Link
              href="/products"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#1d2c26] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
            >
              Browse products
              <ArrowRight className="size-4 text-[#d0ed98] dark:text-[#14201b]" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
